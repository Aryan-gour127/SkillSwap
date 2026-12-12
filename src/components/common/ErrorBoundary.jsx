import React from 'react';
import { ErrorState } from './StateViews';

/**
 * Route-level React ErrorBoundary rendering an editorial recovery screen on runtime errors.
 */
export class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, errorMessage: '' };
  }

  static getDerivedStateFromError(error) {
    return {
      hasError: true,
      errorMessage: error?.message || 'Unexpected rendering error.'
    };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="px-4 py-12">
          <ErrorState
            title="Unable to render this view"
            description={this.state.errorMessage}
            actionLabel="Try Again"
            onAction={() => this.setState({ hasError: false, errorMessage: '' })}
          />
        </div>
      );
    }

    return this.props.children;
  }
}
