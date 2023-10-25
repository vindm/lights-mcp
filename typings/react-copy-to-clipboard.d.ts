declare module 'react-copy-to-clipboard' {
    import * as React from 'react';

    interface Options {
        debug?: boolean;
        message?: string;
        format?: string;
    }

    interface CopyToClipboardProps {
        text: string;
        children: React.ReactElement;
        onCopy?: (text: string, result: boolean) => void;
        options?: Options;
    }

    export class CopyToClipboard extends React.PureComponent<CopyToClipboardProps> {
        static CopyToClipboard: typeof CopyToClipboard;
    }

    export default CopyToClipboard;
}
