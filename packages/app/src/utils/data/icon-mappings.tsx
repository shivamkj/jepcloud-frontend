// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { Australia } from 'icons/custom/flags/australia'
import { Canada } from 'icons/custom/flags/canada'
import { Germany } from 'icons/custom/flags/germany'
import { India } from 'icons/custom/flags/india'
import { Netherlands } from 'icons/custom/flags/netherlands'
import { Singapore } from 'icons/custom/flags/singapore'
import { UnitedKingdom } from 'icons/custom/flags/united-kingdom'
import { Usa } from 'icons/custom/flags/usa'

export const countryFlags: Record<string, React.FunctionComponent<React.SVGProps<SVGSVGElement>>> = {
  US: Usa,
  NL: Netherlands,
  SG: Singapore,
  GB: UnitedKingdom,
  DE: Germany,
  CA: Canada,
  IN: India,
  AU: Australia,
}
