import React, { Component } from "react";

class ErrorBoundary extends Component {
    constructor(props) {
        super(props)
        this.state = { error: false }
    }

    static getDerivedStateFromError(error) {
        console.log(error.message);
        return { error: true }
    }

    componentDidCatch(error, msg) {
        console.log(`Error Catched : ${error}` , msg);
    }

    render() {
        if (this.state.error) {
            return (
                <div className="flex flex-col items-center justify-center h-screen text-center">
                    <h2 className="text-2xl font-bold text-red-600">Something went wrong.</h2>
                    <p className="text-gray-500 mt-2">Please try again later.</p>
                </div>
            )
        }
        return this.props.children
    }
}

export default ErrorBoundary
