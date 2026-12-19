// Test fixture: this file uses react-router-dom v5 exports that v6 and v7 removed.
// Dependabot opens a major-update pull request, and the app should list these call sites.
import React from 'react';
import {
  BrowserRouter,
  Prompt,
  Redirect,
  Route,
  Switch,
  useHistory,
  withRouter,
} from 'react-router-dom';

function Home() {
  const history = useHistory();
  return <button onClick={() => history.push('/about')}>About</button>;
}

function About({ location }) {
  return <p>You are at {location.pathname}</p>;
}

const AboutWithRouter = withRouter(About);

export default function App() {
  return (
    <BrowserRouter>
      <Prompt when={false} message="Leave this page?" />
      <Switch>
        <Route exact path="/" component={Home} />
        <Route path="/about" component={AboutWithRouter} />
        <Redirect to="/" />
      </Switch>
    </BrowserRouter>
  );
}
