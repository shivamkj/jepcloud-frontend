// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { apiUrl } from 'app/utils/constants'
import { allCountries } from 'app/utils/data/countries'
import { describeError } from 'app/utils/helpers'
import { create } from 'core/lib'
import { post } from 'core/request'

interface VerificationStore {
  verified: boolean
  processing: boolean
  phoneAdded: boolean
  error: string | undefined
  resendInterval: NodeJS.Timeout | undefined
  resendIn: number
  otpTokens: string[]
  phoneNum: string
  editPhone: () => void
  sendOtp: (phoneNum: string | undefined, countryCode: string | undefined) => void
  verifyOtp: (phoneNum: string | undefined) => void
  setError: (error: string) => void
}

export const useVerification = create<VerificationStore>((set, get) => ({
  verified: false,
  processing: false,
  error: undefined,
  resendInterval: undefined,
  phoneAdded: false,
  resendIn: 0,
  otpTokens: [],
  phoneNum: '',

  editPhone: () => set({ phoneAdded: false }),

  setError: (error: string) => set({ processing: false, error }),

  sendOtp: async (phoneNum: string | undefined, countryCode: string | undefined) => {
    // Validation Check
    if (countryCode == null || countryCode.length == 0) return set({ error: 'Please select country code' })
    if (phoneNum == null) return set({ error: 'Please enter phone number' })
    if (countryCode != '91') return set({ error: 'Only onboarding India currently. Please mail for other countries' })

    // Check phone number length
    const country = allCountries.find((c) => c.dial_code == countryCode)
    if (country == null) return set({ error: 'Invalid country' })
    if (country.minLength != null && phoneNum.length < country.minLength) {
      return set({ error: 'Phone number too short' })
    } else if (country.maxLength != null && phoneNum.length > country.maxLength) {
      return set({ error: 'Phone number too long' })
    }

    const { resendInterval } = get()
    if (resendInterval) clearInterval(resendInterval)

    set({ processing: true, error: undefined })
    try {
      const fullPhoneNum = '+' + countryCode + phoneNum
      const token = await post<string>(`${apiUrl}/onboard/otp/send`, null, {
        query: { phone: fullPhoneNum },
      })
      const { otpTokens } = get()
      otpTokens.push(token)

      let seconds = 30
      const interval = setInterval(() => {
        seconds -= 1
        set({ resendIn: seconds })
        if (seconds === 0) {
          clearInterval(interval)
          set({ resendInterval: undefined })
        }
      }, 1000)

      set({
        processing: false,
        resendInterval: interval,
        phoneNum: fullPhoneNum,
        resendIn: seconds,
        phoneAdded: true,
      })
    } catch (error) {
      get().setError(describeError(error).message)
    }
  },

  verifyOtp: async (otp: string | undefined) => {
    if (otp == null || otp.length != 6) return set({ error: 'Enter complete OTP' })

    set({ processing: true, error: undefined })
    try {
      const { phoneNum, otpTokens } = get()
      await post(`${apiUrl}/onboard/otp/verify`, { phoneNum, otp, otpTokens })

      set({ processing: false, verified: true })
    } catch (error) {
      get().setError(describeError(error).message)
    }
  },
}))
