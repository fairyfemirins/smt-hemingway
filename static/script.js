document.addEventListener('DOMContentLoaded', () => {
    const editor = CodeMirror.fromTextArea(document.getElementById('editor'), {
        lineNumbers: true,
        mode: 'text/plain',
        theme: 'default'
    });
    
    const analyzeBtn = document.getElementById('analyze-btn');
    const readabilityResults = document.getElementById('readability-results');
    const suggestionsList = document.getElementById('suggestions');
    
    analyzeBtn.addEventListener('click', () => {
        const text = editor.getValue();
        
        // Basic readability analysis (client-side)
        const gradeLevel = calculateGradeLevel(text);
        const adverbs = (text.match(/\bly\b/gi) || []).length;
        const passiveVoice = (text.match(/\b(by|was|were|be|been|being)\b/gi) || []).length;
        const complexSentences = (text.split(/[.!?]/).length - 1) || 0;
        
        // Update readability results
        readabilityResults.innerHTML = `
            <li>Grade Level: ${gradeLevel}</li>
            <li>Adverbs: ${adverbs}</li>
            <li>Passive Voice: ${passiveVoice}</li>
            <li>Complex Sentences: ${complexSentences}</li>
        `;
        
        // Placeholder suggestions
        suggestionsList.innerHTML = `
            <li>Consider shortening complex sentences.</li>
            <li>Reduce adverb usage for clearer writing.</li>
        `;
        
        // Highlight text
        highlightText(text);
    });
    
    function calculateGradeLevel(text) {
        // Flesch-Kincaid Grade Level (simplified)
        const sentences = text.split(/[.!?]/).filter(s => s.trim().length > 0).length;
        const words = text.split(/\s+/).filter(w => w.length > 0).length;
        const syllables = text.split(/\s+/).reduce((acc, word) => acc + countSyllables(word), 0);
        
        if (sentences === 0 || words === 0) return 0;
        const asl = words / sentences;
        const asw = syllables / words;
        return Math.round((0.39 * asl) + (11.8 * asw) - 15.59);
    }
    
    function countSyllables(word) {
        // Simplified syllable counter
        word = word.toLowerCase();
        if (word.length <= 3) return 1;
        return Math.max(1, word.match(/[aeiouy]+/g)?.length || 1);
    }
    
    function highlightText(text) {
        const cm = editor.getDoc();
        cm.eachLine(line => {
            const lineText = cm.getLine(line.lineNo());
            const adverbRegex = /\b(\w+ly)\b/gi;
            const passiveRegex = /\b(am|is|are|was|were|be|been|being)\b/gi;
            
            let match;
            while ((match = adverbRegex.exec(lineText)) !== null) {
                cm.markText(
                    { line: line.lineNo(), ch: match.index },
                    { line: line.lineNo(), ch: match.index + match[0].length },
                    { className: "highlight-adverb" }
                );
            }
            while ((match = passiveRegex.exec(lineText)) !== null) {
                cm.markText(
                    { line: line.lineNo(), ch: match.index },
                    { line: line.lineNo(), ch: match.index + match[0].length },
                    { className: "highlight-passive" }
                );
            }
        });
    }
});