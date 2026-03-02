grammar CustomLanguage;

// 根规则：匹配整个文档
document
    : (braces | brackets | parentheses | singleQuotedString | doubleQuotedString | backtickString)*
    ;

// 匹配 {} 括号
braces
    : '{' content? '}'
    ;

// 匹配 [] 括号
brackets
    : '[' content? ']'
    ;

// 匹配 () 括号
parentheses
    : '(' content? ')'
    ;

// 匹配单引号字符串
singleQuotedString
    : '\'' (nonEscapedSingleQuoteChar | escapedChar)* '\''
    ;

// 匹配双引号字符串
doubleQuotedString
    : '"' (nonEscapedDoubleQuoteChar | escapedChar)* '"'
    ;

// 匹配反引号字符串
backtickString
    : '`' (nonEscapedBacktickChar | escapedChar)* '`'
    ;

// 内容：括号内的任意内容
content
    : (WORD | NON_WHITESPACE | braces | brackets | parentheses | singleQuotedString | doubleQuotedString | backtickString)+
    ;

// 单词
WORD
    : [a-zA-Z0-9_]+
    ;

// 非空白字符（排除括号、引号等特殊字符）
NON_WHITESPACE
    : ~[ \t\r\n{}[\]()'"`]
    ;

// 非转义的单引号字符
nonEscapedSingleQuoteChar
    : ~['\\]
    ;

// 非转义的双引号字符
nonEscapedDoubleQuoteChar
    : ~["\\]
    ;

// 非转义的反引号字符
nonEscapedBacktickChar
    : ~[`\\]
    ;

// 转义字符
escapedChar
    : '\\' .
    ;

// 忽略空白字符
WS
    : [ \t\r\n]
    ;
