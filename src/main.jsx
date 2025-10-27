import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import JSXSyntax from './JSXSyntax';
import Expressions from './Expressions';
import JSXRules from './JSXRules';
import AttributesStyling from './AttributesStyling';
import Conditional from './Conditional';
import FunctionComponent from './FunctionComponent';
import ClassComponent from './ClassComponent';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <App /> */}
    {/* <JSXSyntax /> */}
    {/* <Expressions /> */}
    {/* <JSXRules /> */}
    {/* <AttributesStyling /> */}
    {/* <Conditional /> */}
    {/* <FunctionComponent name="John" /> */}
    {/* <ClassComponent /> */}
  </StrictMode>,
)
