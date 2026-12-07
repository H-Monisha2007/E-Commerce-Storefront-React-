import { AlertCircle, RefreshCw } from 'lucide-react';
export default function ErrorState({ message, onRetry }) {
  return <div className="state-panel error-panel"><AlertCircle size={34}/><h2>We hit a little snag</h2><p>{message || 'Something went wrong while loading the store.'}</p>
    {onRetry && <button className="button button-dark" onClick={onRetry}><RefreshCw size={16}/> Try again</button>}
  </div>;
}