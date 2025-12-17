const quizData = {
    easy: [
        {
            question: "What is Java?",
            options: ["Operating System", "Programming Language", "Database", "Browser"],
            answer: 1,
            category: "Java Basics",
            explanation: "Java is a high-level, class-based, object-oriented programming language."
        },
        {
            question: "Which keyword is used to define a class in Java?",
            options: ["define", "class", "object", "create"],
            answer: 1,
            category: "Java Basics",
            explanation: "The 'class' keyword is used to define a class in Java."
        },
        {
            question: "Which method is the entry point of a Java program?",
            options: ["start()", "run()", "main()", "init()"],
            answer: 2,
            category: "Java Basics",
            explanation: "The main() method is the entry point for any Java application."
        },
        {
            question: "What symbol ends a Java statement?",
            options: [":", ".", ";", ","],
            answer: 2,
            category: "Java Basics",
            explanation: "Semicolon (;) is used to terminate statements in Java."
        },
        {
            question: "Which data type stores whole numbers?",
            options: ["float", "double", "int", "char"],
            answer: 2,
            category: "Java Basics",
            explanation: "int is used to store whole numbers (integers) in Java."
        },
        {
            question: "Which keyword is used to create an object?",
            options: ["make", "object", "new", "class"],
            answer: 2,
            category: "Java Basics",
            explanation: "The 'new' keyword is used to create new objects in Java."
        },
        {
            question: "What is the correct file extension for Java files?",
            options: [".jav", ".java", ".class", ".js"],
            answer: 1,
            category: "Java Basics",
            explanation: "Java source files have the .java extension."
        },
        {
            question: "Which statement prints output in Java?",
            options: ["print()", "echo()", "console.log()", "System.out.println()"],
            answer: 3,
            category: "Java Basics",
            explanation: "System.out.println() is used to print output in Java."
        },
        {
            question: "Java is:",
            options: ["Platform-dependent", "Platform-independent", "OS-dependent", "Hardware-dependent"],
            answer: 1,
            category: "Java Basics",
            explanation: "Java is platform-independent due to the Java Virtual Machine (JVM)."
        },
        {
            question: "Which keyword makes a variable constant?",
            options: ["static", "const", "final", "fixed"],
            answer: 2,
            category: "Java Basics",
            explanation: "The 'final' keyword makes a variable constant in Java."
        },
        // New Easy Questions
        {
            question: "Which operator is used for addition?",
            options: ["*", "-", "+", "/"],
            answer: 2,
            category: "Syntax",
            explanation: "The + operator is used for addition in Java."
        },
        {
            question: "What is the default value of an int variable?",
            options: ["1", "0", "null", "-1"],
            answer: 1,
            category: "Syntax",
            explanation: "The default value of an int instance variable is 0."
        },
        {
            question: "Which loop is guaranteed to execute at least once?",
            options: ["for", "while", "do-while", "foreach"],
            answer: 2,
            category: "Control Flow",
            explanation: "The do-while loop executes the block of code at least once before checking the condition."
        },
        {
            question: "How do you write a single-line comment in Java?",
            options: ["#", "/*", "//", "<!--"],
            answer: 2,
            category: "Syntax",
            explanation: "// is used for single-line comments in Java."
        },
        {
            question: "Which data type is used to store text?",
            options: ["String", "char", "Text", "word"],
            answer: 0,
            category: "Data Types",
            explanation: "String is used to store a sequence of characters (text)."
        },
        {
            question: "Which keyword is used to import a package?",
            options: ["package", "import", "include", "use"],
            answer: 1,
            category: "Syntax",
            explanation: "The 'import' keyword is used to bring other classes or packages into visibility."
        },
        {
            question: "What is the size of a boolean variable?",
            options: ["1 bit", "1 byte", "Virtual Machine dependent", "2 bytes"],
            answer: 2,
            category: "Data Types",
            explanation: "The size of a boolean is not precisely defined in the Java specification and is JVM dependent."
        },
        {
            question: "Which of these is NOT a Java keyword?",
            options: ["static", "Boolean", "void", "private"],
            answer: 1,
            category: "Syntax",
            explanation: "Boolean is a wrapper class, not a keyword (boolean is the keyword)."
        },
        {
            question: "What is the result of 10 % 3?",
            options: ["3", "10", "1", "0"],
            answer: 2,
            category: "Operators",
            explanation: "The modulus operator (%) returns the remainder. 10 divided by 3 is 3 with a remainder of 1."
        },
        {
            question: "Which method finds the length of a String?",
            options: ["length()", "size()", "getSize()", "count()"],
            answer: 0,
            category: "Strings",
            explanation: "The length() method returns the number of characters in a String."
        }
    ],
    medium: [
        {
            question: "What does OOP stand for?",
            options: ["Object-Oriented Programming", "Open Object Program", "Optional Object Process", "Organized Output Program"],
            answer: 0,
            category: "OOP & Core Java",
            explanation: "OOP stands for Object-Oriented Programming."
        },
        {
            question: "Which concept allows a class to inherit another class?",
            options: ["Encapsulation", "Polymorphism", "Inheritance", "Abstraction"],
            answer: 2,
            category: "OOP & Core Java",
            explanation: "Inheritance allows a class to inherit properties and methods from another class."
        },
        {
            question: "Which access modifier restricts access to the same class only?",
            options: ["public", "protected", "default", "private"],
            answer: 3,
            category: "OOP & Core Java",
            explanation: "Private access modifier restricts access to the same class only."
        },
        {
            question: "What is method overloading?",
            options: ["Same method name, different parameters", "Same method name, same parameters", "Different method name, same parameters", "Method inside method"],
            answer: 0,
            category: "OOP & Core Java",
            explanation: "Method overloading means having multiple methods with the same name but different parameters."
        },
        {
            question: "Which keyword is used to inherit a class?",
            options: ["implement", "inherits", "extends", "super"],
            answer: 2,
            category: "OOP & Core Java",
            explanation: "The 'extends' keyword is used for inheritance in Java."
        },
        {
            question: "What is an interface?",
            options: ["A class with constructors", "A blueprint with abstract methods", "A database connection", "An object"],
            answer: 1,
            category: "OOP & Core Java",
            explanation: "An interface is a blueprint of a class with abstract methods."
        },
        {
            question: "Which collection does NOT allow duplicates?",
            options: ["List", "ArrayList", "Set", "Vector"],
            answer: 2,
            category: "OOP & Core Java",
            explanation: "Set does not allow duplicate elements."
        },
        {
            question: "What does the this keyword refer to?",
            options: ["Parent class", "Current object", "Static method", "Interface"],
            answer: 1,
            category: "OOP & Core Java",
            explanation: "'this' refers to the current object in Java."
        },
        {
            question: "Which exception occurs when dividing by zero?",
            options: ["NullPointerException", "IOException", "ArithmeticException", "InputMismatchException"],
            answer: 2,
            category: "OOP & Core Java",
            explanation: "ArithmeticException occurs when dividing by zero."
        },
        {
            question: "Which package contains the Scanner class?",
            options: ["java.io", "java.sql", "java.util", "java.lang"],
            answer: 2,
            category: "OOP & Core Java",
            explanation: "Scanner class is in the java.util package."
        },
        // New Medium Questions
        {
            question: "What is the parent class of all classes in Java?",
            options: ["String", "Object", "Class", "System"],
            answer: 1,
            category: "OOP",
            explanation: "The Object class is the root of the class hierarchy in Java."
        },
        {
            question: "Which keyword is used to access the parent class constructor?",
            options: ["this", "parent", "super", "base"],
            answer: 2,
            category: "OOP",
            explanation: "The 'super' keyword is used to refer to the parent class objects or constructors."
        },
        {
            question: "Which of these is a checked exception?",
            options: ["NullPointerException", "ArrayIndexOutOfBoundsException", "IOException", "ArithmeticException"],
            answer: 2,
            category: "Exceptions",
            explanation: "IOException is a checked exception and must be handled or declared."
        },
        {
            question: "What is the difference between == and .equals() for Strings?",
            options: ["No difference", "== compares values, .equals() compares references", "== compares references, .equals() compares content", "Both compare content"],
            answer: 2,
            category: "Strings",
            explanation: "== compares object references, while .equals() checks for value equality (content)."
        },
        {
            question: "Which keyword prevents a method from being overridden?",
            options: ["static", "final", "abstract", "const"],
            answer: 1,
            category: "OOP",
            explanation: "A final method cannot be overridden by subclasses."
        },
        {
            question: "What is the default value of a boolean?",
            options: ["true", "false", "null", "0"],
            answer: 1,
            category: "Data Types",
            explanation: "The default value of a boolean instance variable is false."
        },
        {
            question: "Which collection preserves insertion order?",
            options: ["HashSet", "TreeSet", "ArrayList", "HashMap"],
            answer: 2,
            category: "Collections",
            explanation: "ArrayList maintains the order in which elements are inserted."
        },
        {
            question: "Can an abstract class be instantiated?",
            options: ["Yes", "No", "Only if it has a constructor", "Only inside main"],
            answer: 1,
            category: "OOP",
            explanation: "Abstract classes cannot be instantiated directly; they must be subclassed."
        },
        {
            question: "What is the purpose of the 'static' keyword?",
            options: ["Make variable constant", "Belongs to class rather than instance", "Restrict access", "Allow inheritance"],
            answer: 1,
            category: "OOP",
            explanation: "Static members belong to the class itself, not to specific instances."
        },
        {
            question: "Which interface does ArrayList implement?",
            options: ["Set", "Map", "List", "Queue"],
            answer: 2,
            category: "Collections",
            explanation: "ArrayList implements the List interface."
        }
    ],
    hard: [
        {
            question: "Which statement is TRUE about interfaces?",
            options: ["Interfaces can have constructors", "Interfaces support multiple inheritance", "Interfaces contain only variables", "Interfaces are objects"],
            answer: 1,
            category: "Advanced Java",
            explanation: "Interfaces support multiple inheritance in Java."
        },
        {
            question: "What is the role of JVM?",
            options: ["Compiles Java code", "Runs bytecode", "Writes source code", "Stores data"],
            answer: 1,
            category: "Advanced Java",
            explanation: "JVM (Java Virtual Machine) runs Java bytecode."
        },
        {
            question: "Which keyword is used for synchronization?",
            options: ["lock", "synchronized", "secure", "threadsafe"],
            answer: 1,
            category: "Advanced Java",
            explanation: "The 'synchronized' keyword is used to control access to shared resources by multiple threads."
        },
        {
            question: "What is a marker interface?",
            options: ["Interface with one method", "Interface with no methods", "Interface with constants", "Interface with default methods"],
            answer: 1,
            category: "Advanced Java",
            explanation: "A marker interface is an empty interface (no methods) used to signal a property to the JVM (e.g., Serializable)."
        },
        {
            question: "Which map allows null keys?",
            options: ["TreeMap", "Hashtable", "HashMap", "ConcurrentHashMap"],
            answer: 2,
            category: "Advanced Java",
            explanation: "HashMap allows one null key and multiple null values."
        },
        {
            question: "What is the purpose of the 'transient' keyword?",
            options: ["Make variable static", "Prevent serialization", "Make variable constant", "Allow multithreading"],
            answer: 1,
            category: "Advanced Java",
            explanation: "Transient variables are not serialized during object serialization."
        },
        {
            question: "Which class is immutable?",
            options: ["StringBuilder", "StringBuffer", "String", "ArrayList"],
            answer: 2,
            category: "Advanced Java",
            explanation: "String objects are immutable in Java."
        },
        {
            question: "What is the default priority of a thread?",
            options: ["1", "5", "10", "0"],
            answer: 1,
            category: "Advanced Java",
            explanation: "The default priority of a thread in Java is 5 (NORM_PRIORITY)."
        },
        {
            question: "Which design pattern is used by Singleton?",
            options: ["Creational", "Structural", "Behavioral", "Architectural"],
            answer: 0,
            category: "Advanced Java",
            explanation: "Singleton is a Creational design pattern."
        },
        {
            question: "What is the size of long in Java?",
            options: ["32 bit", "64 bit", "16 bit", "128 bit"],
            answer: 1,
            category: "Advanced Java",
            explanation: "long is a 64-bit signed integer."
        },
        // New Hard Questions
        {
            question: "Which of these is NOT a functional interface?",
            options: ["Runnable", "Callable", "Comparator", "Serializable"],
            answer: 3,
            category: "Advanced Java",
            explanation: "Serializable is a marker interface, not a functional interface (it has no methods)."
        },
        {
            question: "What is the time complexity of HashMap.get() in best case?",
            options: ["O(n)", "O(log n)", "O(1)", "O(n log n)"],
            answer: 2,
            category: "Collections",
            explanation: "The average/best case time complexity for HashMap operations is O(1)."
        },
        {
            question: "Which garbage collector is the default in Java 9+?",
            options: ["Serial GC", "Parallel GC", "G1 GC", "CMS GC"],
            answer: 2,
            category: "JVM",
            explanation: "G1 (Garbage First) GC is the default garbage collector in modern Java versions."
        },
        {
            question: "What is the difference between throw and throws?",
            options: ["No difference", "throw declares exception, throws explicitly throws it", "throw explicitly throws exception, throws declares it", "Both declare exceptions"],
            answer: 2,
            category: "Exceptions",
            explanation: "'throw' is used to explicitly throw an exception, while 'throws' declares that a method might throw an exception."
        },
        {
            question: "Which method is used to start a thread?",
            options: ["run()", "start()", "execute()", "init()"],
            answer: 1,
            category: "Threads",
            explanation: "start() creates a new thread and calls the run() method. Calling run() directly just executes it in the current thread."
        },
        {
            question: "What is the purpose of the 'volatile' keyword?",
            options: ["Make variable constant", "Prevent serialization", "Ensure visibility across threads", "Make method synchronized"],
            answer: 2,
            category: "Threads",
            explanation: "Volatile ensures that the value of a variable is always read from main memory, not from thread cache."
        },
        {
            question: "Which stream operation is terminal?",
            options: ["filter()", "map()", "sorted()", "collect()"],
            answer: 3,
            category: "Streams",
            explanation: "collect() is a terminal operation that triggers the processing of the stream."
        },
        {
            question: "What is the output of: System.out.println(1.0/0.0);",
            options: ["ArithmeticException", "Infinity", "NaN", "0.0"],
            answer: 1,
            category: "Tricky",
            explanation: "Floating point division by zero results in Infinity, not an exception."
        },
        {
            question: "Which class allows modifying strings without creating new objects?",
            options: ["String", "StringBuilder", "StringConstant", "CharBuffer"],
            answer: 1,
            category: "Strings",
            explanation: "StringBuilder (and StringBuffer) allows mutable strings."
        },
        {
            question: "What is the purpose of Optional class?",
            options: ["To handle nulls gracefully", "To optimize loops", "To create optional arguments", "To speed up compilation"],
            answer: 0,
            category: "Java 8",
            explanation: "Optional is a container object used to contain not-null objects, helping to avoid NullPointerException."
        }
    ]
};
