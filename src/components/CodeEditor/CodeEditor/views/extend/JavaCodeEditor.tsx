import React from "react";

export class JavaCodeEditor extends React.Component<any, any> {
    render() {
        return (
            <div>
                <div className="code-editor">
                    <div className="code-editor-title">
                        <div className="code-editor-title-text">
                            {this.props.title}
                        </div>
                    </div>
                    <div className="code-editor-content">
                        <div className="code-editor-content-text">
                            <pre>{this.props.content}</pre>
                        </div>
                    </div>
                </div>
            </div>
        );
    }
}
