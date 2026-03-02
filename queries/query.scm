;; 匹配 {} 括号
(braces "{" @left "}" @right)
(braces_without_quote "{" @left "}" @right)

;; 匹配 [] 括号
(brackets "[" @left "]" @right)

;; 匹配 () 括号
(parentheses "(" @left ")" @right)

;; ;; 匹配单引号字符串
;; (single_quoted_string "'" @left "'" @right)
;; 
;; ;; 匹配双引号字符串
(double_quoted_string "\"" @left "\"" @right)

;; 匹配反引号字符串
(backtick_string "`" @left "`" @right)
