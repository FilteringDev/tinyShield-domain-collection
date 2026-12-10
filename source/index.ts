import {
	Normal as NormalData,
	Full as FullData,
	EachDomain as EachDomainData,
	EachDomainFull as EachDomainFullData,
	Manifest as ManifestData
} from './domain-data.js'

export type DomainCollectionManifest = {
	readonly SchemaVersion: 3
	readonly ContentHash: string
	readonly SourcePackage: '@filteringdev/tinyshield-lib'
	readonly SourcePackageVersion: string
	readonly Counts: {
		readonly Normal: number
		readonly Full: number
		readonly EachDomain: number
		readonly EachDomainFull: number
	}
}

export const Normal = NormalData
export const Full = FullData
export const EachDomain = EachDomainData
export const EachDomainFull = EachDomainFullData
export const Manifest = ManifestData as DomainCollectionManifest
export { getDomainsList, isAllowedToRun } from './lib.js'