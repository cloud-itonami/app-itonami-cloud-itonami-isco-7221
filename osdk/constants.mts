export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-7221" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-722-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.forgeshopschedulingcoordination" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco7221" as const;
export const ONTOLOGY_DISPLAY_NAME = "Forge Shop Scheduling Coordination Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for ISCO-08 7221 (Blacksmiths, Hammersmiths and Forging Press Workers) covering forge-shop crew scheduling, task orchestration, supply coordination, and governor-gated decision recor" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/forge-shop-scheduling-coordination-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ForgeCrewMember": "entityId",
  "ForgeTaskRecord": "entityId",
  "SupplyOrder": "entityId",
  "GovernorDecisionRecord": "entityId",
  "ForgeShopFacility": "entityId",
  "AdvisorRecommendation": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "assign-crew-to-task": {
    "objectType": "ForgeTaskRecord",
    "primaryKey": "entityId"
  },
  "submit-supply-order": {
    "objectType": "SupplyOrder",
    "primaryKey": "entityId"
  },
  "record-governor-decision": {
    "objectType": "GovernorDecisionRecord",
    "primaryKey": "entityId"
  },
  "complete-forge-task": {
    "objectType": "ForgeTaskRecord",
    "primaryKey": "entityId"
  },
  "register-facility": {
    "objectType": "ForgeShopFacility",
    "primaryKey": "entityId"
  },
  "accept-advisor-recommendation": {
    "objectType": "AdvisorRecommendation",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
