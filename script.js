document.addEventListener('DOMContentLoaded', function() {
    const obfuscateBtn = document.getElementById('obfuscateBtn');
    const copyBtn = document.getElementById('copyButton');
    const copyIcon = document.getElementById('copyBtn');
    const notification = document.getElementById('notification');
    const inputCode = document.getElementById('inputCode');
    const outputCode = document.getElementById('outputCode');
    const scriptType = document.getElementById('scriptType');
    
    obfuscateBtn.addEventListener('click', function() {
        const code = inputCode.value.trim();
        const type = scriptType.value;
        const level = document.querySelector('input[name="level"]:checked').value;
        
        if (!code) {
            outputCode.value = "Error: Masukkan kode script terlebih dahulu!";
            return;
        }
        
        try {
            const obfuscated = obfuscate(code, type, level);
            outputCode.value = obfuscated;
        } catch (error) {
            outputCode.value = `Error: ${error.message}`;
        }
    });
    
    function copyToClipboard() {
        if (!outputCode.value) return;
        
        outputCode.select();
        outputCode.setSelectionRange(0, 99999);
        document.execCommand('copy');
        
        notification.classList.add('show');
        setTimeout(() => {
            notification.classList.remove('show');
        }, 2000);
    }
    
    copyBtn.addEventListener('click', copyToClipboard);
    copyIcon.addEventListener('click', copyToClipboard);
    
    function obfuscate(code, type, level) {
        let obfuscated = code;
        
        const techniques = [];
        
        if (level === 'low') {
            techniques.push('zeroWidth');
            techniques.push('homoglyphs');
        } else if (level === 'medium') {
            techniques.push('zeroWidth', 'homoglyphs', 'concatenation', 'escape');
        } else if (level === 'high') {
            techniques.push('zeroWidth', 'homoglyphs', 'concatenation', 'escape', 'encoding');
        }
        
        for (const technique of techniques) {
            switch (technique) {
                case 'zeroWidth':
                    obfuscated = insertZeroWidthChars(obfuscated);
                    break;
                case 'homoglyphs':
                    obfuscated = replaceWithHomoglyphs(obfuscated);
                    break;
                case 'concatenation':
                    obfuscated = applyStringConcatenation(obfuscated, type);
                    break;
                case 'escape':
                    obfuscated = applyEscapeSequences(obfuscated, type);
                    break;
                case 'encoding':
                    obfuscated = applyEncoding(obfuscated, type);
                    break;
            }
        }
        
        return obfuscated;
    }
    
    function insertZeroWidthChars(str) {
        const zeroWidthChars = ['\u200B', '\u200C', '\u200D', '\uFEFF'];
        let result = '';
        
        for (let i = 0; i < str.length; i++) {
            result += str[i];
            if (Math.random() > 0.7) {
                result += zeroWidthChars[Math.floor(Math.random() * zeroWidthChars.length)];
            }
        }
        
        return result;
    }
    
    function replaceWithHomoglyphs(str) {
        const homoglyphs = {
            'a': ['а', 'ɑ', 'α'],
            'c': ['с', 'ϲ', 'ⅽ'],
            'e': ['е', 'е', 'є'],
            'i': ['і', 'і', 'ⅰ'],
            'o': ['о', 'ο', 'о'],
            'p': ['р', 'р', 'ρ'],
            's': ['ѕ', 'ѕ', 'ѕ'],
            'x': ['х', 'х', 'х'],
            'y': ['у', 'у', 'у'],
            'A': ['А', 'Α', 'А'],
            'B': ['В', 'Β', 'В'],
            'C': ['С', 'С', 'Ⅽ'],
            'E': ['Е', 'Ε', 'Е'],
            'H': ['Н', 'Η', 'Н'],
            'I': ['І', 'Ι', 'Ⅰ'],
            'J': ['Ј', 'Ј', 'Ј'],
            'K': ['К', 'Κ', 'Κ'],
            'M': ['М', 'Μ', 'М'],
            'N': ['Ν', 'Ν', 'Ν'],
            'O': ['О', 'Ο', 'О'],
            'P': ['Р', 'Ρ', 'Р'],
            'S': ['Ѕ', 'Ѕ', 'Ѕ'],
            'T': ['Т', 'Τ', 'Т'],
            'X': ['Х', 'Χ', 'Х'],
            'Y': ['Ү', 'Υ', 'Ү'],
            'Z': ['Ζ', 'Ζ', 'Ζ']
        };
        
        let result = '';
        for (let i = 0; i < str.length; i++) {
            const char = str[i];
            if (homoglyphs[char] && Math.random() > 0.5) {
                result += homoglyphs[char][Math.floor(Math.random() * homoglyphs[char].length)];
            } else {
                result += char;
            }
        }
        
        return result;
    }
    
    function applyStringConcatenation(str, type) {
        if (str.includes('"') || str.includes("'")) {
            const quoteChar = str.includes('"') ? "'" : '"';
            
            const parts = [];
            const chunkSize = Math.max(1, Math.floor(str.length / 5));
            
            for (let i = 0; i < str.length; i += chunkSize) {
                parts.push(str.substring(i, i + chunkSize));
            }
            
            if (type === 'batch') {
                return parts.join('^');
            } else if (type === 'jscript') {
                return parts.join('+');
            } else if (type === 'vbscript') {
                return parts.join('&');
            } else if (type === 'powershell') {
                return parts.join('+');
            }
        }
        
        return str;
    }
    
    function applyEscapeSequences(str, type) {
        if (type === 'batch') {
            return str.split('').map(char => {
                if (Math.random() > 0.7) {
                    return '^' + char;
                }
                return char;
            }).join('');
        } else if (type === 'jscript' || type === 'vbscript') {
            return str.split('').map(char => {
                if (Math.random() > 0.7) {
                    return 'Chr(' + char.charCodeAt(0) + ')';
                }
                return char;
            }).join('');
        } else if (type === 'powershell') {
            return str.split('').map(char => {
                if (Math.random() > 0.7) {
                    return '[char]0x' + char.charCodeAt(0).toString(16);
                }
                return char;
            }).join('');
        }
        
        return str;
    }
    
    function applyEncoding(str, type) {
        if (type === 'batch') {
            return str;
        }
        
        const base64Encoded = btoa(unescape(encodeURIComponent(str)));
        
        if (type === 'jscript') {
            return `eval(atob("${base64Encoded}"))`;
        } else if (type === 'vbscript') {
            return `ExecuteGlobal(Base64Decode("${base64Encoded}"))`;
        } else if (type === 'powershell') {
            return `[System.Text.Encoding]::UTF8.GetString([System.Convert]::FromBase64String("${base64Encoded}")) | Invoke-Expression`;
        }
        
        return str;
    }
});