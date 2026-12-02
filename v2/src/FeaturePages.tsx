import {lazy} from 'react';
import type {AppController} from './useApp';
const AssistantPage=lazy(()=>import('./assistant/AssistantPage').then(m=>({default:m.AssistantPage})));
const LearningPlanPage=lazy(()=>import('./learning-plan/LearningPlanPage').then(m=>({default:m.LearningPlanPage})));
const PlacementPage=lazy(()=>import('./placement/PlacementPage').then(m=>({default:m.PlacementPage})));
const ConversationsPage=lazy(()=>import('./conversations/ConversationsPage').then(m=>({default:m.ConversationsPage})));
const GrammarPage=lazy(()=>import('./grammar/GrammarPage').then(m=>({default:m.GrammarPage})));
const SettingsPage=lazy(()=>import('./design/SettingsPage').then(m=>({default:m.SettingsPage})));
const BackupPage=lazy(()=>import('./BackupPage').then(m=>({default:m.BackupPage})));
export function FeaturePages({app}:{app:AppController}){
 const {tab,assistant,assistantRef,learningPlan,placement,conversations,grammar,theme,ThemeState,lang,L,lessonId,goals,now,accent,A,rate,R,t,persist,setGoals,speak,learningEvidence,storeAssistant,askAssistant,startAssistantQuiz,answerAssistantQuiz,saveLearningPreferences,startLearningToday,savePlacement,saveConversation,saveGrammar,go}=app;
 return <>
{tab==='assistant'&&<AssistantPage key={lessonId||'assistant-index'} routeId={lessonId} state={assistant} t={t} send={askAssistant} start={startAssistantQuiz} answer={answerAssistantQuiz} discard={()=>storeAssistant({...assistantRef.current,quiz:null})} clear={()=>storeAssistant({...assistantRef.current,history:[]})} open={d=>go(d.tab,d.scope,d.id)} speak={speak}/>}
{tab==='learning-plan'&&<LearningPlanPage state={learningPlan} evidence={learningEvidence} now={now} t={t} save={saveLearningPreferences} startToday={startLearningToday} open={r=>go(r.tab,r.scope,r.id)} placement={()=>go('placement')}/>}
{tab==='placement'&&<PlacementPage state={placement} t={t} accent={accent} rate={rate} save={savePlacement} open={r=>go(r.tab,r.scope,r.id)}/>}
{tab==='conversations'&&<ConversationsPage key={lessonId||'conversations-index'} id={lessonId} progress={conversations} t={t} open={id=>go('conversations','',id)} back={()=>go('conversations')} accent={accent} rate={rate} save={saveConversation}/>}
{tab==='grammar'&&<GrammarPage key={lessonId||'grammar-index'} id={lessonId} progress={grammar} t={t} open={id=>go('grammar','',id)} back={()=>go('grammar')} speak={speak} save={saveGrammar}/>}
{tab==='settings'&&<SettingsPage t={t} lang={lang} theme={theme} accent={accent} rate={rate} goals={goals} setLanguage={v=>{if(persist('em-language',v))L(v)}} setTheme={v=>{if(persist('em-theme-v1',v))ThemeState(v)}} setAccent={v=>{if(persist('em-accent',v))A(v)}} setRate={v=>{if(persist('em-rate',v))R(v)}} setGoals={setGoals} backup={()=>go('backup')} speak={()=>speak('Welcome to English Masterbook')}/>}
{tab==='backup'&&<BackupPage t={t} back={()=>go('settings')}/>}
 </>;
}
