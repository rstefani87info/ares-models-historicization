import defaultIdentity from "../../dbModelling/src/defaultIdentity";

// eslint-disable-next-line no-unused-vars
export function setHistoricizated (entity, linkedPropertyName){

}



export const historicizatedEntity = {
    "name": "HistoricizatedEntity",
    "plural": "HistoricizatedEntities",
    "description": "Historicizated entity",
    "version": "1.0.0",
    "properties": [
        defaultIdentity,
    ]
}