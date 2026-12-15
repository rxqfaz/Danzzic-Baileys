export const DANZZIC_BAILEYS = {
    name: 'Danzzic Baileys',
    version: '1.0.0',
    maintainer: 'Danzzicikiwir',
    upstream: 'WhiskeySockets/Baileys',
    description: 'Independently maintained Baileys fork'
} as const

export const getDanzzicInfo = () => {
    return {
        ...DANZZIC_BAILEYS,
        runtime: `Node.js ${process.version}`
    }
}
