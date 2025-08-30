import { EnvListing } from 'app/settings/environement/utils/schema'
import { QueryFunctionContext } from 'core/react-query'
import { get } from 'core/request'
import { apiUrl } from './helpers'

// ******* Envrionments *******
export function getEnvList({ queryKey }: QueryFunctionContext) {
  return get<EnvListing[]>(`${apiUrl}/p/${queryKey[0]}/env`)
}
export function getEnvDetails({ queryKey }: QueryFunctionContext) {
  return get<EnvListing>(`${apiUrl}/p/${queryKey[0]}/env/${queryKey[1]}`)
}
