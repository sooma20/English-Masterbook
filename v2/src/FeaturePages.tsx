import {grammarStats} from './grammar/progress';
import {conversationStats} from './conversations/progress';
import {lazy} from 'react';
import {loadExamples} from './curriculum/examples';
import type {AppController} from './useApp';
const SpeakingStudio=lazy(()=>import('./speaking/SpeakingStudio').then(m=>({default:m.SpeakingStudio})));
const ReadingPage=lazy(()=>import('./integration/ReadingPage').then(m=>({default:m.ReadingPage})));
const AssistantPage=lazy(async()=>{await loadExamples();return import('./assistant/AssistantPage').then(m=>({default:m.AssistantPage}));});
const LearningPlanPage=lazy(()=>import('./learning-plan/LearningPlanPage').then(m=>({default:m.LearningPlanPage})));
const PlacementPage=lazy(()=>import('./placement/PlacementPage').then(m=>({default:m.PlacementPage})));
const ConversationsPage=lazy(()=>import('./conversations/ConversationsPage').then(m=>({default:m.ConversationsPage})));
const GrammarPage=lazy(()=>import('./grammar/GrammarPage').then(m=>({default:m.GrammarPage})));
const SettingsPage=lazy(()=>import('./design/SettingsPage').then(m=>({default:m.SettingsPage})));
const BackupPage=lazy(()=>import('./BackupPage').then(m=>({default:m.BackupPage})));
export function FeaturePages({app}:{app:AppController}){
 const {tab,assistant,assistantRef,learningPlan,placement,conversations,grammar,theme,ThemeState,lang,L,lessonId,goals,now,accent,A,rate,R,t,persist,setGoals,speak,learningEvidence,storeAssistant,askAssistant,startAssistantQuiz,answerAssistantQuiz,saveLearningPreferences,startLearningToday,savePlacement,saveConversation,saveGrammar,go}=app;
 return <>
{tab==='speaking'&&<SpeakingStudio key={lessonId||'speaking-index'} id={lessonId} t={t} accent={accent} rate={rate} voiceURI={app.voiceURI} open={id=>go('speaking','',id)} back={()=>go(lessonId?'speaking':'learn')} conversation={id=>go('conversations','',id)}/>}
{tab==='reading'&&<ReadingPage key={lessonId||'reading-index'} id={lessonId} attempts={app.activity.reading} now={now} t={t} save={app.saveReading} open={id=>go('reading','',id)} back={()=>go('reading')}/>}
{tab==='assistant'&&<AssistantPage key={lessonId||'assistant-index'} routeId={lessonId} state={assistant} independent={app.independent} saveIndependent={app.saveIndependent} t={t} send={askAssistant} start={startAssistantQuiz} answer={answerAssistantQuiz} discard={()=>storeAssistant({...assistantRef.current,quiz:null})} clear={()=>storeAssistant({...assistantRef.current,history:[]})} open={d=>go(d.tab,d.scope,d.id)} speak={speak}/>}
{tab==='learning-plan'&&<LearningPlanPage state={learningPlan} evidence={learningEvidence} now={now} t={t} save={saveLearningPreferences} startToday={startLearningToday} open={r=>go(r.tab,r.scope,r.id,r.mode,r.reviewDay,r.entryId)} placement={()=>go('placement')}/>}
{tab==='placement'&&<PlacementPage completed={{lessons:app.stats.lessons.filter(l=>l.complete).map(l=>l.id),grammar:grammarStats(grammar).rows.filter(x=>x.complete).map(x=>x.id),conversations:conversationStats(conversations).rows.filter(x=>x.complete).map(x=>x.id),reading:app.integration.events.filter(e=>e.kind==='reading'&&e.done).map(e=>e.id)}} state={placement} t={t} accent={accent} rate={rate} voiceURI={app.voiceURI} save={savePlacement} open={r=>go(r.tab,r.scope,r.id)}/>}
{tab==='conversations'&&<ConversationsPage key={lessonId||'conversations-index'} id={lessonId} progress={conversations} t={t} open={id=>go('conversations','',id)} back={()=>go('conversations')} accent={accent} rate={rate} voiceURI={app.voiceURI} save={saveConversation} studio={id=>go('speaking','',id)}/>}
{tab==='grammar'&&<GrammarPage key={lessonId||'grammar-index'} id={lessonId} progress={grammar} t={t} open={id=>go('grammar','',id)} back={()=>go('grammar')} speak={speak} save={saveGrammar}/>}
{tab==='settings'&&<SettingsPage t={t} lang={lang} theme={theme} accent={accent} rate={rate} voiceURI={app.voiceURI} setVoiceURI={app.setVoiceURI} goals={goals} setLanguage={v=>{if(persist('em-language',v))L(v)}} setTheme={v=>{if(persist('em-theme-v1',v))ThemeState(v)}} setAccent={v=>{if(persist('em-accent',v))A(v)}} setRate={v=>{if(persist('em-rate',v))R(v)}} setGoals={setGoals} backup={()=>go('backup')} speak={()=>speak('Welcome to English Masterbook')}/>}
{tab==='backup'&&<BackupPage t={t} back={()=>go('settings')} reminder={app.backupReminder} status={app.backupStatus} canConfirm={app.canUpdateBackupReminder} confirmSaved={app.confirmBackupSaved}/>}
 </>;
}
