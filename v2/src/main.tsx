import {Component,type ReactNode} from 'react';
import {createRoot} from 'react-dom/client';
import {App} from './App';
import {startStorage} from './storage';
import './style.css';
import './design/ui.css';
class ErrorBoundary extends Component<{children:ReactNode},{failed:boolean}>{
 state={failed:false};
 static getDerivedStateFromError(){return {failed:true};}
 render(){if(!this.state.failed)return this.props.children;const ar=document.documentElement.lang==='ar';return <main><section className="empty-state" role="alert"><h1>{ar?'تعذر عرض التطبيق':'Unable to display the app'}</h1><p>{ar?'لم تُحذف بياناتك. أعد تحميل الصفحة.':'Your data was not cleared. Reload the page.'}</p><button className="primary" onClick={()=>window.location.reload()}>{ar?'إعادة التحميل':'Reload'}</button></section></main>;}
}
const root=createRoot(document.getElementById('root')!);
startStorage(()=>root.render(<ErrorBoundary><App/></ErrorBoundary>));
