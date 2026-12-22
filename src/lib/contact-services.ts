export const CONTACT_SERVICES = [
  {
    "sv": "takinspektion",
    "en": "roof-inspection",
    "labelSv": "Takbesiktning",
    "labelEn": "Roof inspection"
  },
  {
    "sv": "termisk-inspektion",
    "en": "thermal-inspection",
    "labelSv": "Termografering",
    "labelEn": "Thermal inspection"
  },
  {
    "sv": "fasadinspektion",
    "en": "facade-inspection",
    "labelSv": "Fasadbesiktning",
    "labelEn": "Facade inspection"
  },
  {
    "sv": "solcellsinspektion",
    "en": "solar-panel-inspection",
    "labelSv": "Solceller",
    "labelEn": "Solar panel inspection"
  },
  {
    "sv": "fuktinspektion",
    "en": "moisture-inspection",
    "labelSv": "Läckage och fukt",
    "labelEn": "Moisture inspection"
  },
  {
    "sv": "eltermografering",
    "en": "electrical-thermography",
    "labelSv": "Eltermografering",
    "labelEn": "Electrical thermography"
  },
  {
    "sv": "industriinspektion",
    "en": "industrial-inspection",
    "labelSv": "Industriinspektion",
    "labelEn": "Industrial inspection"
  },
  {
    "sv": "vindkraftinspektion",
    "en": "wind-turbine-inspection",
    "labelSv": "Vindkraft",
    "labelEn": "Wind turbine inspection"
  },
  {
    "sv": "dronarinmatning",
    "en": "drone-surveying",
    "labelSv": "Inmätning",
    "labelEn": "Drone surveying"
  },
  {
    "sv": "situationsplan",
    "en": "site-plan",
    "labelSv": "Situationsplan och tomtkarta",
    "labelEn": "Site plan and plot map"
  },
  {
    "sv": "volymberakning",
    "en": "volume-calculation",
    "labelSv": "Volymberäkning",
    "labelEn": "Volume calculation"
  },
  {
    "sv": "fotogrammetri-3d-modell",
    "en": "photogrammetry-3d-model",
    "labelSv": "Punktmoln och 3D-modell",
    "labelEn": "Photogrammetry and 3D model"
  },
  {
    "sv": "3d-kartlaggning",
    "en": "3d-mapping",
    "labelSv": "Ortofoto",
    "labelEn": "3D mapping"
  },
  {
    "sv": "lidar-skanning",
    "en": "lidar-scanning",
    "labelSv": "LiDAR-skanning",
    "labelEn": "LiDAR scanning"
  },
  {
    "sv": "markmodellering",
    "en": "terrain-modeling",
    "labelSv": "Terrängmodell",
    "labelEn": "Terrain modeling"
  },
  {
    "sv": "bim-underlag",
    "en": "bim-data",
    "labelSv": "BIM-underlag",
    "labelEn": "BIM survey data"
  },
  {
    "sv": "digital-tvilling",
    "en": "digital-twin",
    "labelSv": "Digital tvilling",
    "labelEn": "Digital twin"
  },
  {
    "sv": "forvaltningsavtal",
    "en": "maintenance-agreement",
    "labelSv": "Förvaltningsavtal",
    "labelEn": "Maintenance agreement"
  },
  {
    "sv": "annat",
    "en": "other",
    "labelSv": "Annat / Osäker",
    "labelEn": "Other / Not sure"
  }
] as const

export function validService(value: unknown): value is string {
  return typeof value === 'string' && (value === '' || CONTACT_SERVICES.some(item => item.sv === value || item.en === value))
}
