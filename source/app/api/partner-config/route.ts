import {noStoreJson} from '@/lib/server-env';

export async function GET(){
 return noStoreJson({avatarEnabled:Boolean(process.env.SIMLI_API_KEY?.trim())});
}
