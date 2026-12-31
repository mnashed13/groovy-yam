import { marked } from 'marked/lib/marked.cjs';
import htmlToReact from './htmlToReact';

export default function(markdown) {
    if (!markdown) {
        return null;
    }
    return htmlToReact(marked.parse(markdown));
};
