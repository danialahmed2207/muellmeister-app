import { Stadt } from '../types';

export const staedte: Stadt[] = [
  { id: '1', name: 'Hemer', plz: ['58675'], bundesland: 'NRW' },
  { id: '2', name: 'Dortmund', plz: ['44135', '44137', '44139', '44147'], bundesland: 'NRW' },
  { id: '3', name: 'Essen', plz: ['45127', '45128', '45130', '45133'], bundesland: 'NRW' },
  { id: '4', name: 'Düsseldorf', plz: ['40210', '40211', '40212', '40213'], bundesland: 'NRW' },
  { id: '5', name: 'Köln', plz: ['50667', '50668', '50670', '50672'], bundesland: 'NRW' },
  { id: '6', name: 'Münster', plz: ['48143', '48145', '48147', '48149'], bundesland: 'NRW' },
  { id: '7', name: 'Wuppertal', plz: ['42103', '42105', '42107', '42109'], bundesland: 'NRW' },
  { id: '8', name: 'Bielefeld', plz: ['33602', '33604', '33605', '33607'], bundesland: 'NRW' },
  { id: '9', name: 'Duisburg', plz: ['47051', '47053', '47055', '47057'], bundesland: 'NRW' },
  { id: '10', name: 'Gelsenkirchen', plz: ['45879', '45881', '45883', '45884'], bundesland: 'NRW' },
  { id: '11', name: 'Aachen', plz: ['52062', '52064', '52066', '52068'], bundesland: 'NRW' },
];

export function findeStadtDurchPLZ(plz: string): Stadt | undefined {
  return staedte.find(stadt => stadt.plz.includes(plz));
}

export function findeStadtDurchName(name: string): Stadt | undefined {
  return staedte.find(stadt => 
    stadt.name.toLowerCase() === name.toLowerCase()
  );
}
