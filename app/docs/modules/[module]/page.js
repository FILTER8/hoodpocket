import DataPlayground from './data-playground';
import {notFound} from 'next/navigation';
import {modules} from '../../modules-data';
import SoundCreator from '../../../sound/sound-creator';
import Playground from './playground';
export function generateStaticParams(){return modules.map(m=>({module:m.id}))}
export default async function ModulePage({params}){const {module}=await params;const m=modules.find(v=>v.id===module);if(!m)notFound();return m.id==='audio'?<SoundCreator docs/>:(['storage','time'].includes(m.id)?<DataPlayground module={m}/>:<Playground module={m}/>)}
