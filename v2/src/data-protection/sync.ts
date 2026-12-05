import type {Backup} from '../backup.ts';
// Contract only: no provider, URL, credentials, browser permissions, transport,
// automatic merge or runtime activation. A future implementation needs consent.
export type SyncSnapshot={revision:string;backup:Backup};
export type SyncStatus={status:'disabled'}|{status:'ready'}|{status:'error';reason:'unavailable'|'invalid'|'unauthorized'};
export type PullResult={status:'disabled'}|{status:'empty'}|{status:'ok';snapshot:SyncSnapshot}|{status:'error';reason:'unavailable'|'invalid'|'unauthorized'};
export type PushResult={status:'disabled'}|{status:'ok';revision:string}|{status:'conflict';remoteRevision:string}|{status:'error';reason:'unavailable'|'invalid'|'unauthorized'};
export interface SyncAdapter{
 status():Promise<SyncStatus>;
 pull():Promise<PullResult>;
 // expectedRevision=null means create only; mismatch must return conflict.
 push(backup:Backup,expectedRevision:string|null):Promise<PushResult>;
}
export function disabledSyncAdapter():SyncAdapter{
 return {async status(){return {status:'disabled'};},async pull(){return {status:'disabled'};},async push(){return {status:'disabled'};}};
}
