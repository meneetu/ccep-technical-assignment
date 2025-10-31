import React from 'react';
import { BrowserRouter as Router, Route, Switch } from 'react-router-dom';
import HealthGoalsPage from './pages/HealthGoalsPage.jsx';

function App() {
    return (
        <Router>
            <div className="App">
                <Switch>
                    <Route path="/" exact component={HealthGoalsPage} />
                </Switch>
            </div>
        </Router>
    );
}

export default App;
