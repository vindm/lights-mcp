// import React, { useEffect, useState } from 'react';
// import Editor from '@monaco-editor/react';
//
// function SQLExpressionInput() {
//   const [sqlExpression, setSQLExpression] = useState('');
//
//   const [monaco, setMonaco] = useState(null);
//
//   useEffect(() => {
//     if (!monaco) {
//       return;
//     }
//
//     function createDependencyProposals(range) {
//       return [
//         {
//           label: 'CONCAT',
//           documentation:
//             'Concatenates one or more strings, or concatenates one or more binary values. If any of the values is null, the result is also null.',
//           insertText: 'CONCAT()',
//           kind: monaco.languages.CompletionItemKind.Function,
//           range: range
//         },
//         {
//           label: 'SPLIT_PARTS',
//           documentation:
//             'Splits a given string at a specified character and returns the requested part.',
//           insertText: 'SPLIT_PARTS()',
//           kind: monaco.languages.CompletionItemKind.Function,
//           range: range
//         }
//       ];
//     }
//
//     if (!monaco.languages.getLanguages().some(({ id }) => id === 'snowflake-sql')) {
//       // Register a new language
//       monaco.languages.register({ id: 'snowflake-sql' });
//       monaco.languages.setMonarchTokensProvider('snowflake-sql', {
//         tokenizer: {
//           root: [
//             [/CONCAT|SPLIT_PARTS/, 'keyword'],
//             [/\w+/, 'identifier'],
//             [/['"].*?['"]/, 'string'],
//             [/\d+(\.\d+)?/, 'number'],
//             [/[,()]/, 'delimiter']
//           ]
//         }
//       });
//       monaco.languages.registerCompletionItemProvider('snowflake-sql', {
//         provideCompletionItems: function (model, position) {
//           // Get the text before the cursor
//           const word = model.getWordUntilPosition(position);
//           const range = {
//             startLineNumber: position.lineNumber,
//             endLineNumber: position.lineNumber,
//             startColumn: word.startColumn,
//             endColumn: word.endColumn
//           };
//           // Compute the suggestions
//           return {
//             suggestions: createDependencyProposals(range)
//           };
//         }
//       });
//       monaco.editor.onDidCreateModel(function (model) {
//         function validate() {
//           const textToValidate = model.getValue();
//
//           // return a list of markers indicating errors to display
//
//           // replace the below with your actual validation code which will build
//           // the proper list of markers
//
//           const markers = [
//             {
//               severity: monaco.MarkerSeverity.Error,
//               startLineNumber: 1,
//               startColumn: 2,
//               endLineNumber: 1,
//               endColumn: 5,
//               message: 'hi there'
//             }
//           ];
//
//           // change mySpecialLanguage to whatever your language id is
//           monaco.editor.setModelMarkers(model, 'snowflake-sql', markers);
//         }
//
//         let handle = null;
//         model.onDidChangeContent(() => {
//           // debounce
//           clearTimeout(handle);
//           handle = setTimeout(() => validate(), 500);
//         });
//         validate();
//       });
//     }
//   }, [monaco]);
//
//   return (
//     <Editor
//       height='200px'
//       defaultLanguage='snowflake-sql'
//       defaultValue={sqlExpression}
//       onChange={(value) => setSQLExpression(value)}
//       beforeMount={setMonaco}
//       options={{
//         minimap: { enabled: false },
//         scrollbar: { vertical: 'auto' }
//       }}
//     />
//   );
// }
//
// export default SQLExpressionInput;
