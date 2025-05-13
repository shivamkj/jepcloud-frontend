// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { Au } from 'icons/custom/flags/au'
import { Br } from 'icons/custom/flags/br'
import { Ca } from 'icons/custom/flags/ca'
import { De } from 'icons/custom/flags/de'
import { Fr } from 'icons/custom/flags/fr'
import { Gb } from 'icons/custom/flags/gb'
import { Ie } from 'icons/custom/flags/ie'
import { In } from 'icons/custom/flags/in'
import { Jp } from 'icons/custom/flags/jp'
import { Kr } from 'icons/custom/flags/kr'
import { Nl } from 'icons/custom/flags/nl'
import { Se } from 'icons/custom/flags/se'
import { Sg } from 'icons/custom/flags/sg'
import { Us } from 'icons/custom/flags/us'

export const countryFlags: Record<string, React.FunctionComponent<React.SVGProps<SVGSVGElement>>> = {
  AU: Au, // Australia
  BR: Br, // Brazil
  CA: Ca, // Canada
  DE: De, // Germany
  FR: Fr, // France
  GB: Gb, // United Kingdom
  IE: Ie, // Ireland
  IN: In, // India
  JP: Jp, // Japan
  KR: Kr, // South Korea
  NL: Nl, // Netherlands
  SG: Sg, // Singapore
  SE: Se, // Sweden
  US: Us, // USA (United States of America)
}
