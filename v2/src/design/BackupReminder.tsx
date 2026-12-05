import {ShieldCheck} from 'lucide-react';
import type {AppController} from '../useApp';
export function BackupReminder({app}:{app:AppController}){
 const {t,backupStatus,go,snoozeBackupReminder}=app;
 if(!backupStatus.due)return null;
 return <section className="backup-reminder ui-panel" aria-label={t('تذكير النسخ الاحتياطي','Backup reminder')}>
  <div className="backup-reminder-heading"><ShieldCheck size={23} aria-hidden="true"/><h2>{t('حان وقت النسخ الاحتياطي','Time to back up your progress')}</h2></div>
  <p>{t('لديك '+backupStatus.activeDays+' يوم نشاط منذ آخر نسخة مؤكدة. احفظ نسخة خارج المتصفح لحماية تقدمك.','You have '+backupStatus.activeDays+' active learning days since your last confirmed backup. Save a copy outside this browser to protect your progress.')}</p>
  <div className="backup-reminder-actions"><button className="primary" onClick={()=>go('backup')}>{t('إنشاء نسخة احتياطية','Create backup')}</button><button className="quick-action" disabled={!app.canUpdateBackupReminder} onClick={snoozeBackupReminder}>{t('ذكّرني بعد 3 أيام نشاط','Remind me after 3 active days')}</button></div>
 </section>;
}
