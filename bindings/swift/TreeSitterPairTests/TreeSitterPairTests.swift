import XCTest
import SwiftTreeSitter
import TreeSitterPair

final class TreeSitterPairTests: XCTestCase {
    func testCanLoadGrammar() throws {
        let parser = Parser()
        let language = Language(language: tree_sitter_pair())
        XCTAssertNoThrow(try parser.setLanguage(language),
                         "Error loading pair grammar")
    }
}
