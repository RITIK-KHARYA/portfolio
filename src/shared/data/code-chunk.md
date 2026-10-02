    						                INPUT
    						                  |
    						                  v
    						          filepath + source code
    						                  |
    						                  v
    						              PARSER
    						                  |
    						                  v
    						              AST tree
    						                  |
    						                  v
    						              EXTRACT
    						                  |
    						                  v
    						       functions/classes/types/imports
    						                  |
    						                  v
    						            SCOPE TREE
    						                  |
    						                  v
    						        semantic relationships
    						                  |
    						                  v
    						             CHUNKING
    						                  |
    						                  v
    						        small meaningful chunks
    						                  |
    						                  v
    						             CONTEXT
    						                  |
    						                  v
    						       scope + siblings + imports
    						                  |
    						                  v
    						          contextualizedText

basic diagram depicting the working of system

    										Tree-sitter
    										    ↓
    										AST
    										    ↓
    										extract entities
    										    ↓
    										build relationships
    										    ↓
    										split code
    										    ↓
    										add context

the expected working we are considering

what and in which flow we are extracting data :

    									ExtractedEntity
    								        |
    								        +-- type
    								        +-- name
    								        +-- signature
    								        +-- docstring
    								        +-- byteRange
    								        +-- lineRange
    								        +-- parent
    								        +-- node

### what i noticed and what i thought and what i wondered

- that i know ai loves contexts
- but what if file size is more then 5000 lines of code ( ai won't love to load and read all 5000 lines of code just )
- to fix one simple spelling mistake
