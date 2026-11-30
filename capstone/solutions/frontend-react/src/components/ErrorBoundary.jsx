import { Component } from 'react';

// A CLASS component. Error boundaries are one of the few things that still need classes.
// It shows the lifecycle methods you learn about in Module 4.
export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { error: null };          // class components keep state in this.state
  }

  static getDerivedStateFromError(error) { // called when a child component crashes
    return { error };
  }

  componentDidCatch(error, info) {        // good place to log errors
    console.error('Something broke:', error, info.componentStack);
  }

  render() {
    if (this.state.error) {
      return (
        <div className="container py-5 text-center">
          <h1 className="h3">😵 Something went wrong</h1>
          <p className="text-secondary">{this.state.error.message}</p>
          <a className="btn btn-danger" href="/">Back to home</a>
        </div>
      );
    }
    return this.props.children;
  }
}
