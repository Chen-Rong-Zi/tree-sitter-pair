module.exports = grammar({
    name: 'custom_language', // 语言名称

    rules: {
        // 根节点：匹配整个文档
        document: $ => repeat(choice(
            $.braces,
            $.brackets,
            $.parentheses,
            // $.single_quoted_string,
            $.double_quoted_string,
            $.backtick_string,
            /[^ \t\r\n{}\[\]()`"]+/    // 其他非空白字符
    )),

    // 匹配 {} 括号
    braces: $ => seq(
      '{',
      optional($.content),
      '}'
    ),

    // 匹配 [] 括号
    brackets: $ => seq(
      '[',
      optional($.content),
      ']'
    ),

    // 匹配 () 括号
    parentheses: $ => seq(
      '(',
      optional($.content),
      ')'
    ),

    // // 匹配单引号字符串
    // single_quoted_string: $ => seq(
    //   "'",
    //   // repeat(choice(
    //   //   /[^'\\]/, // 非转义字符
    //   //   /\\./     // 转义字符
    //   // )),
    //   optional($.content),
    //   "'",
    // ),

    // 匹配 {} 括号
    braces_without_quote: $ => seq(
      '{',
      optional($.content_without_quote),
      '}'
    ),

    // 匹配 [] 括号
    brackets_without_quote: $ => seq(
      '[',
      optional($.content_without_quote),
      ']'
    ),

    // 匹配 [] 括号
    parentheses_without_quote: $ => seq(
      '(',
      optional($.content_without_quote),
      ')'
    ),

    // 匹配双引号字符串
    double_quoted_string: $ => seq(
        '"',
        optional(
            $.content_without_quote,
        ),
        '"'
    ),

    // 匹配反引号字符串
    backtick_string: $ => seq(
        '`',
        repeat(choice(
            /[^`\\]/, // 非转义字符
            /\\./     // 转义字符
        )),
        '`'
    ),

    // 内容：括号内的任意内容
    content_without_quote: $ => repeat1(choice(
        $.braces_without_quote,       // 嵌套 {}
        $.brackets_without_quote,     // 嵌套 []
        $.parentheses_without_quote,  // 嵌套 ()
        // $.single_quoted_string,
        // $.double_quoted_string,
        // $.backtick_string,
        /[^ \t\r\n{}\[\]()`"]+/    // 其他非空白字符
    )),

    // 内容：括号内的任意内容
    content: $ => repeat1(choice(
      $.braces,       // 嵌套 {}
      $.brackets,     // 嵌套 []
      $.parentheses,  // 嵌套 ()
      // $.single_quoted_string,
      $.double_quoted_string,
      $.backtick_string,
      /[^ \t\r\n{}\[\]()`]+/    // 其他非空白字符
                    ))
    }
});
