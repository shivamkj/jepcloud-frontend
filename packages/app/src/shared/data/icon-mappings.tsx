// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { Au } from 'fe/icons/custom/flags/au'
import { Br } from 'fe/icons/custom/flags/br'
import { Ca } from 'fe/icons/custom/flags/ca'
import { De } from 'fe/icons/custom/flags/de'
import { Fr } from 'fe/icons/custom/flags/fr'
import { Gb } from 'fe/icons/custom/flags/gb'
import { Ie } from 'fe/icons/custom/flags/ie'
import { In } from 'fe/icons/custom/flags/in'
import { Jp } from 'fe/icons/custom/flags/jp'
import { Kr } from 'fe/icons/custom/flags/kr'
import { Nl } from 'fe/icons/custom/flags/nl'
import { Se } from 'fe/icons/custom/flags/se'
import { Sg } from 'fe/icons/custom/flags/sg'
import { Us } from 'fe/icons/custom/flags/us'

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
  US: Us // USA (United States of America)
}
