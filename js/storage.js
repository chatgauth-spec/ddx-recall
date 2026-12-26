// ddx reCall: 900 starter flashcards and browser storage.
// This replaces js/storage.js. No other JavaScript files need to change.
const KEY = "recall-study-v1"; // Keep the same key to preserve saved data.
const STARTER_VERSION = 3;

export function uid() {
  return globalThis.crypto?.randomUUID?.() || Date.now().toString(36) + Math.random().toString(36).slice(2);
}

// Each subject contains exactly 50 question/answer pairs.
const STARTER_CARDS = {
  "C Programming": [
    ["What does a C compiler do?", "Translates C source code into object or machine code, reporting errors it detects."],
    ["What is the purpose of main()?", "It is the entry point of a hosted C program."],
    ["What does #include <stdio.h> provide?", "Declarations for standard input/output functions such as printf and scanf."],
    ["What is the difference between a declaration and a definition?", "A declaration introduces a name and type; a definition provides the entity itself, such as storage for a variable or a function body."],
    ["How do you declare an integer variable named count?", "int count;"],
    ["How do you initialize an integer variable to 10?", "int count = 10;"],
    ["What does const int x = 5; mean?", "x is an integer object initialized to 5 that cannot be modified through x."],
    ["Which C type is used for a single character?", "char."],
    ["What is the difference between float and double?", "Both represent floating-point values, but double has at least as much precision as float."],
    ["How do you determine the size of a type in bytes?", "Use sizeof(type), for example sizeof(int)."],
    ["What is the result of 7 / 2 using two int operands?", "3; integer division truncates toward zero."],
    ["What is the result of 17 % 5?", "2, the integer remainder."],
    ["What does the ++ operator do?", "Increments its operand by one."],
    ["What is the difference between ++i and i++?", "Both increment i; ++i yields the new value, while i++ yields the old value."],
    ["What is the difference between = and ==?", "= assigns a value; == compares two values for equality."],
    ["What does the && operator mean?", "Logical AND; the result is true only when both operands are nonzero."],
    ["What does the || operator mean?", "Logical OR; the result is true when at least one operand is nonzero."],
    ["What does the ! operator do?", "Logical NOT; it yields 1 for zero and 0 for nonzero."],
    ["What is the role of an if statement?", "Executes a statement or block when its condition is nonzero."],
    ["When is a switch statement useful?", "Comparing an integer or enumeration expression against several constant case values."],
    ["Why is break often used in switch cases?", "It exits the switch, preventing execution from falling through into the next case."],
    ["What are the three main parts of a for loop?", "Initialization, condition, and update expression."],
    ["What is the difference between while and do-while?", "while tests before the body; do-while tests afterward and runs at least once."],
    ["What does continue do inside a loop?", "Skips the rest of the current iteration and proceeds to the next iteration."],
    ["How do you declare an array of five integers?", "int numbers[5];"],
    ["What is the first valid index of a C array?", "0."],
    ["What happens if you access a C array outside its bounds?", "The behavior is undefined; C does not automatically check array bounds."],
    ["What is a C string?", "A sequence of characters terminated by the null character '\\0'."],
    ["What is the difference between strlen and sizeof on char s[] = \"Hi\"?", "strlen(s) is 2; sizeof(s) is 3 because the array includes the null terminator."],
    ["Which standard header declares strlen and strcmp?", "<string.h>."],
    ["How do you print an integer using printf?", "printf(\"%d\", value);"],
    ["What does \\n represent in a string?", "A newline character."],
    ["Why does scanf(\"%d\", &x) use &x?", "scanf needs the address of x so it can store the input value there."],
    ["How can you check whether scanf read one integer successfully?", "Check that scanf(\"%d\", &x) returns 1."],
    ["What is a function parameter?", "A named value declared in a function that receives an argument when the function is called."],
    ["What does a function prototype describe?", "The function name, return type, and parameter types."],
    ["What does return do inside a function?", "Ends the function and, for a non-void function, supplies a result to its caller."],
    ["What is a pointer?", "An object whose value can refer to another object or function, or be a null pointer."],
    ["What does &x produce?", "The address of x."],
    ["What does *p mean when p is a valid pointer to an int?", "It dereferences p to access the int object that p points to."],
    ["How do you declare a pointer to an int?", "int *p;"],
    ["Does C pass function arguments by value or by reference?", "By value. Passing a pointer value allows the function to modify the object it points to."],
    ["What is a struct?", "A user-defined aggregate type that groups named members, potentially of different types."],
    ["What is the difference between . and -> when accessing struct members?", ". accesses a member of a struct object; -> accesses a member through a pointer to a struct."],
    ["What does malloc do?", "Allocates a requested number of bytes of dynamic storage and returns a pointer, or NULL on failure."],
    ["Why must dynamically allocated memory be freed when no longer needed?", "To release the allocated storage and avoid memory leaks."],
    ["Which header declares malloc and free?", "<stdlib.h>."],
    ["What is recursion?", "A function calling itself, directly or indirectly, typically with a base case that ends the calls."],
    ["What does fopen(\"notes.txt\", \"r\") attempt to do?", "Open notes.txt for reading; it returns a file pointer or NULL if opening fails."],
    ["What is the difference between syntax and logic errors?", "Syntax errors violate language rules; logic errors allow execution but produce incorrect results."]
  ],
  "Differential Equations": [
    ["What is a differential equation?", "An equation involving an unknown function and one or more derivatives of that function."],
    ["What is an ordinary differential equation (ODE)?", "A differential equation involving derivatives with respect to a single independent variable."],
    ["What is a partial differential equation (PDE)?", "A differential equation involving partial derivatives with respect to multiple independent variables."],
    ["What are the dependent and independent variables in dy/dx = x + y?", "y is dependent; x is independent."],
    ["What is the order of a differential equation?", "The order of the highest derivative appearing in the equation."],
    ["What is the order of y''' + 2y' + y = 0?", "Third order."],
    ["What is the degree of a differential equation?", "When the equation is polynomial in its derivatives, the degree is the power of the highest-order derivative."],
    ["What is the degree of (y'')^2 + y' = 0?", "2."],
    ["Is y' = sin(y) a linear differential equation?", "No; the dependent variable occurs inside a nonlinear function."],
    ["What makes an ODE linear?", "The unknown function and its derivatives occur only to the first power, without products among them; coefficients may depend on the independent variable."],
    ["Is y'' + x y' + 3y = e^x linear?", "Yes; the coefficients depend only on x and the y terms are linear."],
    ["What is a general solution?", "A family of solutions usually containing arbitrary constants."],
    ["What is a particular solution?", "A specific solution obtained by fixing arbitrary constants or otherwise selecting one member of a solution family."],
    ["What is an initial value problem (IVP)?", "A differential equation paired with conditions specifying the unknown function and possibly derivatives at an initial point."],
    ["What is an arbitrary constant?", "An unspecified constant that appears during integration and distinguishes members of a solution family."],
    ["How do you verify that a function solves an ODE?", "Compute the required derivatives, substitute them into the equation, and check the identity on its domain."],
    ["Solve dy/dx = 3x^2.", "y = x^3 + C."],
    ["Solve dy/dx = 4 with y(0) = 2.", "y = 4x + 2."],
    ["How do you form a DE from y = C e^x by eliminating C?", "Differentiate to get y' = C e^x, then substitute y to obtain y' - y = 0."],
    ["What is a separable differential equation?", "A first-order equation that can be written dy/dx = f(x)g(y), allowing the variables to be separated where g(y) is nonzero."],
    ["Solve dy/dx = xy.", "y = C e^(x^2/2), including y = 0 when C = 0."],
    ["Solve dy/dx = y with y(0) = 3.", "y = 3e^x."],
    ["Solve dy/dx = -2y with y(0) = 4.", "y = 4e^(-2x)."],
    ["What is the standard form of a first-order linear ODE?", "y' + P(x)y = Q(x)."],
    ["What is the integrating factor for y' + P(x)y = Q(x)?", "μ(x) = e^(∫P(x) dx)."],
    ["What is the integrating factor of y' + (2/x)y = x, for x > 0?", "μ(x) = x^2."],
    ["Solve y' + y = 0.", "y = C e^(-x)."],
    ["Solve y' + 2y = 6.", "y = 3 + C e^(-2x)."],
    ["What is an exact differential equation in two variables?", "An equation M(x,y) dx + N(x,y) dy = 0 for which a potential F exists with F_x = M and F_y = N."],
    ["How do you test exactness on a suitable simply connected domain?", "For continuously differentiable M and N, check whether ∂M/∂y = ∂N/∂x."],
    ["Is 2x dx + 2y dy = 0 exact?", "Yes; the potential is x^2 + y^2, so x^2 + y^2 = C."],
    ["What is the standard Bernoulli equation?", "y' + P(x)y = Q(x)y^n, where n is not 0 or 1 for the nonlinear case."],
    ["What substitution linearizes a Bernoulli equation?", "v = y^(1-n), on a domain where the substitution is defined and invertible."],
    ["What is a second-order linear homogeneous ODE?", "An equation of the form a(x)y'' + b(x)y' + c(x)y = 0, with a(x) nonzero on the interval of interest."],
    ["What is the characteristic equation of y'' - 3y' + 2y = 0?", "r^2 - 3r + 2 = 0."],
    ["Solve y'' - 3y' + 2y = 0.", "y = C1 e^x + C2 e^(2x)."],
    ["What is the general solution when the characteristic roots are distinct real numbers r1 and r2?", "y = C1 e^(r1 x) + C2 e^(r2 x)."],
    ["What is the general solution for a repeated real characteristic root r?", "y = (C1 + C2 x)e^(rx)."],
    ["What is the general solution for characteristic roots α ± iβ, with β nonzero?", "y = e^(αx)[C1 cos(βx) + C2 sin(βx)]."],
    ["Solve y'' + 4y = 0.", "y = C1 cos(2x) + C2 sin(2x)."],
    ["Solve y'' - 4y' + 4y = 0.", "y = (C1 + C2 x)e^(2x)."],
    ["What is the Wronskian of two differentiable functions y1 and y2?", "W = y1 y2' - y1' y2."],
    ["Find the Wronskian of e^x and e^(2x).", "W = e^(3x)."],
    ["Find the Wronskian of sin x and cos x.", "W = -1."],
    ["What does a nonzero Wronskian at a point establish?", "The functions are linearly independent on the interval containing that point."],
    ["What is the superposition principle for a linear homogeneous ODE?", "Any linear combination of solutions is also a solution."],
    ["How is the general solution of a linear nonhomogeneous ODE constructed?", "Add a complementary (homogeneous) solution to one particular solution of the nonhomogeneous equation."],
    ["What is an equilibrium solution of an autonomous ODE y' = f(y)?", "A constant y = c for which f(c) = 0."],
    ["What is Euler's numerical method update rule for y' = f(x,y)?", "y_(n+1) = y_n + h f(x_n,y_n), with x_(n+1) = x_n + h."],
    ["Use one Euler step for y' = x + y, y(0) = 1, h = 0.1.", "y(0.1) ≈ 1 + 0.1(0 + 1) = 1.1."]
  ],
  "Discrete Structures": [
    ["What is a proposition?", "A declarative statement that is either true or false."],
    ["What is the negation of p?", "¬p, which is true exactly when p is false."],
    ["When is p ∧ q true?", "Only when both p and q are true."],
    ["When is p ∨ q false?", "Only when both p and q are false."],
    ["When is p → q false?", "Only when p is true and q is false."],
    ["When is p ↔ q true?", "When p and q have the same truth value."],
    ["What is a tautology?", "A proposition that is true for every possible assignment of truth values."],
    ["What is a contradiction?", "A proposition that is false for every possible assignment of truth values."],
    ["What is a contingency?", "A proposition that is true for some assignments and false for others."],
    ["How many rows are in the truth table for three propositional variables?", "2^3 = 8."],
    ["What is De Morgan's law for ¬(p ∧ q)?", "¬p ∨ ¬q."],
    ["What is De Morgan's law for ¬(p ∨ q)?", "¬p ∧ ¬q."],
    ["What is the contrapositive of p → q?", "¬q → ¬p."],
    ["What is the converse of p → q?", "q → p."],
    ["What is the inverse of p → q?", "¬p → ¬q."],
    ["What does the universal quantifier ∀ mean?", "For every element in the specified domain."],
    ["What does the existential quantifier ∃ mean?", "There exists at least one element in the specified domain."],
    ["Negate ∀x P(x).", "∃x ¬P(x)."],
    ["What is modus ponens?", "From p and p → q, conclude q."],
    ["What is modus tollens?", "From p → q and ¬q, conclude ¬p."],
    ["What is a set?", "A collection of distinct objects, called elements."],
    ["What is a subset?", "A set A is a subset of B if every element of A belongs to B."],
    ["What is the power set of {a,b}?", "{∅, {a}, {b}, {a,b}}."],
    ["How many subsets does a set with n elements have?", "2^n."],
    ["What is the union A ∪ B?", "All elements that belong to A, B, or both."],
    ["What is the intersection A ∩ B?", "All elements common to A and B."],
    ["What is the set difference A \\ B?", "The elements of A that do not belong to B."],
    ["What is the Cartesian product A × B?", "All ordered pairs (a,b) such that a ∈ A and b ∈ B."],
    ["What is a binary relation from A to B?", "Any subset of the Cartesian product A × B."],
    ["When is a relation on A reflexive?", "When every a in A satisfies aRa."],
    ["When is a relation symmetric?", "When aRb implies bRa."],
    ["When is a relation antisymmetric?", "When aRb and bRa imply a = b."],
    ["When is a relation transitive?", "When aRb and bRc imply aRc."],
    ["What properties define an equivalence relation?", "Reflexivity, symmetry and transitivity."],
    ["What properties define a partial order?", "Reflexivity, antisymmetry and transitivity."],
    ["What is a function from A to B?", "A rule assigning exactly one element of B to every element of A."],
    ["What is an injective function?", "Distinct inputs always produce distinct outputs."],
    ["What is a surjective function?", "Every element of the codomain is the image of at least one input."],
    ["What is a bijective function?", "A function that is both injective and surjective."],
    ["What is the pigeonhole principle?", "If more objects than boxes are distributed among the boxes, at least one box contains more than one object."],
    ["What is the multiplication principle of counting?", "If one choice has m possibilities and a following choice has n possibilities for each first choice, there are mn ordered choice sequences."],
    ["How many permutations of n distinct objects are there?", "n!."],
    ["What is the number of ways to select r objects from n distinct objects without regard to order?", "C(n,r) = n!/[r!(n-r)!], for 0 ≤ r ≤ n."],
    ["What are the two main steps of mathematical induction?", "Prove the base case; then show the statement for k implies the statement for k+1."],
    ["What is a graph in discrete mathematics?", "A set of vertices together with edges connecting vertices."],
    ["What is the degree of a vertex in an undirected graph?", "The number of incident edge ends, counting a loop twice."],
    ["What is the handshaking lemma?", "In a finite undirected graph, the sum of vertex degrees equals twice the number of edges."],
    ["What is a tree?", "A connected undirected graph with no cycles."],
    ["How many edges does a finite tree with n vertices have?", "n - 1."],
    ["What is the Big O complexity of a simple loop that executes n times with constant work per iteration?", "O(n)."]
  ],
  "Digital Electronics": [
    ["What is a digital signal?", "A signal represented using discrete levels, typically logic 0 and logic 1."],
    ["What is one bit?", "One binary digit, with value 0 or 1."],
    ["How many bits are in a byte on most modern systems?", "8 bits."],
    ["What is decimal 13 in binary?", "1101₂."],
    ["What is binary 10110 in decimal?", "22."],
    ["What is decimal 25 in hexadecimal?", "19₁₆."],
    ["What is hexadecimal A in decimal?", "10."],
    ["What is binary 1111 + 1?", "10000₂."],
    ["What is the range of an unsigned 8-bit number?", "0 to 255."],
    ["What is the range of a signed 8-bit two's-complement integer?", "-128 to 127."],
    ["How is -5 represented in 8-bit two's complement?", "11111011₂."],
    ["What does an AND gate output?", "1 only when all its inputs are 1."],
    ["What does an OR gate output?", "1 when at least one input is 1."],
    ["What does a NOT gate output?", "The complement of its single input."],
    ["What does a NAND gate output?", "The inverse of the AND output."],
    ["What does a NOR gate output?", "The inverse of the OR output."],
    ["When does a two-input XOR gate output 1?", "When its two inputs are different."],
    ["When does a two-input XNOR gate output 1?", "When its two inputs are equal."],
    ["Why are NAND and NOR called universal gates?", "Each gate type alone can be used to implement any Boolean function."],
    ["What is the Boolean identity A + 0?", "A."],
    ["What is the Boolean identity A · 1?", "A."],
    ["Simplify A + A.", "A, by the idempotent law."],
    ["Simplify A · ¬A.", "0, by the complement law."],
    ["Simplify A + A·B.", "A, by the absorption law."],
    ["What is the Boolean expression for De Morgan's theorem ¬(A·B)?", "¬A + ¬B."],
    ["What is a minterm?", "An AND term containing every Boolean variable exactly once, either complemented or uncomplemented."],
    ["What is a maxterm?", "An OR term containing every Boolean variable exactly once, either complemented or uncomplemented."],
    ["What is sum of products (SOP)?", "A Boolean expression formed by OR-ing one or more AND terms."],
    ["What is product of sums (POS)?", "A Boolean expression formed by AND-ing one or more OR terms."],
    ["What is a Karnaugh map used for?", "Graphically simplifying Boolean expressions by grouping adjacent cells."],
    ["How many cells does a four-variable Karnaugh map contain?", "2^4 = 16."],
    ["How many adjacent cells may be grouped in a Karnaugh map?", "Powers of two: 1, 2, 4, 8, and so on."],
    ["What is a combinational circuit?", "A digital circuit whose outputs depend on its current inputs, not stored previous states."],
    ["What is a sequential circuit?", "A digital circuit whose outputs can depend on both current inputs and stored state."],
    ["What is the difference between a latch and a flip-flop?", "A latch is typically level-sensitive; a flip-flop is typically edge-triggered."],
    ["What are the outputs of a half adder?", "Sum = A XOR B; carry = A AND B."],
    ["How many inputs does a full adder have?", "Three: A, B and carry-in."],
    ["What is a multiplexer (MUX)?", "A circuit that selects one of multiple inputs and routes it to an output."],
    ["How many select inputs are required for a 4-to-1 multiplexer?", "2."],
    ["What is a demultiplexer?", "A circuit that routes one input to one of several outputs."],
    ["What is a decoder?", "A circuit that converts an n-bit input to selected output lines, such as one of 2^n lines."],
    ["What is an encoder?", "A circuit that converts active input lines into a coded output, often binary."],
    ["What is a D flip-flop?", "An edge-triggered storage element that captures the D input at the active clock edge."],
    ["What is a T flip-flop?", "A flip-flop that toggles its state at the active clock edge when T = 1."],
    ["What does a JK flip-flop do when J = K = 1 at its active clock edge?", "Toggles its output state."],
    ["What is a register?", "A group of storage elements used to store multiple bits."],
    ["What is a binary counter?", "A sequential circuit that advances through a sequence of binary states."],
    ["How many states can an ideal 4-bit binary counter represent?", "16."],
    ["What is propagation delay?", "The time between an input change and the corresponding output response."],
    ["What is clock frequency?", "The number of clock cycles per second, measured in hertz."]
  ],
  "Analog Electronics": [
    ["What is a semiconductor?", "A material whose electrical conductivity lies between those of typical conductors and insulators and can be controlled by doping and other conditions."],
    ["What is an intrinsic semiconductor?", "A semiconductor without intentional impurity doping, with thermally generated electrons and holes."],
    ["What is an extrinsic semiconductor?", "A semiconductor intentionally doped to change its carrier concentration."],
    ["What is doping?", "Introducing controlled impurity atoms into a semiconductor to alter its electrical properties."],
    ["What are the majority carriers in n-type material?", "Electrons."],
    ["What are the majority carriers in p-type material?", "Holes."],
    ["What is a hole in a semiconductor?", "A missing valence-band electron that behaves as a positive charge carrier."],
    ["What is a PN junction?", "The boundary between p-type and n-type semiconductor regions."],
    ["What is the depletion region?", "A region near the PN junction depleted of mobile carriers and containing fixed ionized dopants."],
    ["What causes the built-in electric field at a PN junction?", "Carrier diffusion leaves fixed ionized dopants near the junction, creating an electric field."],
    ["How is a diode forward-biased?", "Apply a positive voltage to the anode relative to the cathode."],
    ["How is a diode reverse-biased?", "Apply a negative voltage to the anode relative to the cathode."],
    ["What approximate forward voltage is often assumed for a silicon diode in basic circuit calculations?", "About 0.7 V at typical currents; the actual value depends on current, temperature and device."],
    ["What is reverse saturation current?", "The small reverse current associated with minority carriers in a diode before breakdown, in the idealized diode model."],
    ["Write the idealized Shockley diode equation.", "I = I_S[exp(V_D/(n V_T)) - 1]."],
    ["What is the approximate thermal voltage V_T at room temperature (300 K)?", "About 25.9 mV."],
    ["What is a Zener diode used for?", "Operating in controlled reverse breakdown, commonly for voltage reference or regulation."],
    ["What is an LED?", "A light-emitting diode that produces light when forward current causes electron-hole recombination."],
    ["What is a photodiode?", "A semiconductor diode that converts incident light into electrical current."],
    ["What is rectification?", "Converting alternating current or voltage into a unidirectional waveform."],
    ["What is a half-wave rectifier?", "A rectifier that passes one half-cycle of an AC input and blocks the other."],
    ["What is a full-wave bridge rectifier?", "A circuit typically using four diodes to rectify both AC half-cycles."],
    ["What is the ripple frequency of a full-wave rectifier driven by 50 Hz AC?", "100 Hz."],
    ["Why is a capacitor often connected across a rectifier output?", "To reduce voltage ripple by charging near waveform peaks and supplying current between peaks."],
    ["What is capacitance?", "Charge stored per unit voltage, C = Q/V, measured in farads."],
    ["How does ideal junction capacitance change as reverse bias increases?", "It decreases as the depletion region widens."],
    ["What is Ohm's law for an ideal resistor?", "V = IR."],
    ["Find the current through a 1 kΩ resistor with 5 V across it.", "I = 5/1000 = 5 mA."],
    ["What is electrical power in a DC circuit?", "P = VI, measured in watts."],
    ["Find resistor power for I = 10 mA and R = 1 kΩ.", "P = I²R = 0.1 W."],
    ["What are the three terminals of a bipolar junction transistor (BJT)?", "Emitter, base and collector."],
    ["What are the two main types of BJTs?", "NPN and PNP."],
    ["What is the relationship between BJT terminal currents in magnitude?", "I_E = I_C + I_B."],
    ["What is DC current gain β in a forward-active BJT?", "β = I_C/I_B."],
    ["If β = 100 and I_B = 20 μA, what is I_C in the forward-active model?", "I_C = 2 mA."],
    ["What are the three common BJT operating regions?", "Cutoff, forward-active and saturation."],
    ["What characterizes BJT cutoff in a simple switching model?", "Both junctions are not forward-biased, and collector current is approximately zero apart from leakage."],
    ["What characterizes forward-active operation in an NPN BJT?", "The base-emitter junction is forward-biased and base-collector junction is reverse-biased."],
    ["What characterizes saturation in a BJT?", "Both base-emitter and base-collector junctions are forward-biased."],
    ["Why is transistor biasing necessary for an amplifier?", "To set a suitable DC operating point so the signal can be amplified with acceptable distortion."],
    ["What is a BJT Q-point?", "The quiescent DC collector current and collector-emitter voltage with no applied signal."],
    ["What is a DC load line in a common-emitter resistor circuit?", "A graph of permissible I_C and V_CE values satisfying V_CE = V_CC - I_C R_C, when the emitter is grounded."],
    ["What is the approximate phase relationship between small-signal input and output of a common-emitter voltage amplifier?", "The output is inverted, approximately 180° out of phase."],
    ["What is an emitter follower?", "A common-collector BJT circuit with approximate unity voltage gain and useful current gain."],
    ["Why is emitter degeneration used in transistor amplifiers?", "To provide negative feedback that improves bias stability and linearity, usually reducing voltage gain."],
    ["What is an ideal operational amplifier's input impedance?", "Infinite."],
    ["What is the ideal gain of an inverting op-amp with resistive negative feedback?", "A_v = -R_f/R_in, assuming linear operation and ideal op-amp behavior."],
    ["What is the ideal gain of a non-inverting op-amp with resistive negative feedback?", "A_v = 1 + R_f/R_g."],
    ["What is the cutoff frequency of a simple first-order RC filter?", "f_c = 1/(2πRC), with output taken across the appropriate resistor or capacitor."],
    ["What is the time constant for R = 10 kΩ and C = 10 μF?", "τ = RC = 0.1 s (100 ms)."]
  ],
  "Python Programming": [
    ["What is Python?", "A high-level, general-purpose programming language with dynamic typing."],
    ["How do you print Hello in Python?", "print(\"Hello\")."],
    ["How do you assign 10 to the variable x?", "x = 10."],
    ["What is the type of 3.14?", "float."],
    ["What is the type of \"19\"?", "str."],
    ["What is the type of True?", "bool."],
    ["How do you convert the string \"42\" to an integer?", "int(\"42\")."],
    ["What does input() return by default?", "A string."],
    ["What is the result of 7 / 2 in Python 3?", "3.5."],
    ["What is the result of 7 // 2?", "3, using floor division."],
    ["What is the result of 17 % 5?", "2."],
    ["What does ** mean in an arithmetic expression?", "Exponentiation; for example 2 ** 3 is 8."],
    ["Why is indentation important in Python?", "It defines statement blocks and is part of the language syntax."],
    ["How do you write a single-line comment in Python?", "Begin the comment with #."],
    ["What does if x > 0: do?", "Starts a conditional block executed when x is greater than zero."],
    ["What is the purpose of elif?", "Tests another condition when previous conditions in the if chain were false."],
    ["What does range(5) generate?", "The integers 0, 1, 2, 3 and 4 when iterated."],
    ["How does a while loop work?", "It repeats its body while its condition is truthy."],
    ["What does break do?", "Exits the innermost loop."],
    ["What does continue do?", "Skips to the next iteration of the current loop."],
    ["What is a list?", "An ordered, mutable collection of items."],
    ["How do you append 5 to a list named nums?", "nums.append(5)."],
    ["How do you get the last item of a nonempty list named nums?", "nums[-1]."],
    ["What is the result of [10,20,30][1]?", "20."],
    ["What is the result of [1,2,3,4][1:3]?", "[2, 3]."],
    ["What is a tuple?", "An ordered collection whose element references cannot be reassigned."],
    ["What is a set?", "An unordered collection of unique hashable elements."],
    ["What is a dictionary?", "A mutable mapping from unique hashable keys to values."],
    ["How do you retrieve the value for key \"name\" safely with a default?", "person.get(\"name\", \"Unknown\")."],
    ["What does len([10,20,30]) return?", "3."],
    ["What is a list comprehension?", "A concise expression for building a list, such as [x*x for x in range(5)]."],
    ["What is the output of [x*2 for x in [1,2,3]]?", "[2, 4, 6]."],
    ["How do you define a named Python function?", "Use def, for example def greet(): followed by an indented body."],
    ["What is a return statement used for?", "It ends a function call and provides the returned value."],
    ["What is the difference between a parameter and an argument?", "A parameter is declared by the function; an argument is supplied by the caller."],
    ["What is a lambda expression?", "A small anonymous function defined using a single expression, such as lambda x: x*2."],
    ["What does import math do?", "Makes the math module available through the name math."],
    ["What does math.sqrt(81) return?", "9.0."],
    ["What is an exception?", "An event represented by an exception object that interrupts normal execution unless handled."],
    ["What is the purpose of try and except?", "To run code that may raise an exception and handle selected exceptions."],
    ["What does finally do in a try statement?", "Runs its block when leaving the try statement, whether or not an exception occurred, under normal interpreter execution."],
    ["How do you open a text file for reading and close it automatically?", "Use with open(\"file.txt\", \"r\", encoding=\"utf-8\") as f: followed by an indented block."],
    ["What is a class?", "A definition for a type of object, grouping behavior and data."],
    ["What is an instance?", "An individual object created from a class."],
    ["What is self used for in an ordinary instance method?", "It conventionally names the parameter referring to the instance."],
    ["What does __init__ usually do?", "Initializes the state of a newly created instance."],
    ["What is pip commonly used for?", "Installing and managing Python packages."],
    ["Why use a virtual environment?", "To isolate a project's Python dependencies from other projects."],
    ["What does == compare, unlike is?", "== compares values according to equality rules; is checks object identity."],
    ["What is the result of sorted([3,1,2])?", "[1, 2, 3], a new sorted list."]
  ],
  "Web Development": [
    ["What is HTML used for?", "Defining the structure and meaning of webpage content."],
    ["What is CSS used for?", "Styling webpage layout, typography, colours and visual presentation."],
    ["What is JavaScript used for on the frontend?", "Adding behavior, interactivity, data processing and dynamic updates."],
    ["What does <!DOCTYPE html> do?", "Tells the browser to render the document in standards mode."],
    ["What belongs in the HTML head element?", "Metadata and resources such as the title, stylesheet links and scripts."],
    ["What belongs in the HTML body element?", "The webpage content presented to users."],
    ["What is semantic HTML?", "Using elements according to their meaning, such as nav, main, article and footer."],
    ["What is the purpose of the alt attribute on an image?", "Provides a text alternative when the image cannot be seen or used."],
    ["What is the difference between id and class attributes?", "An ID identifies a unique element; a class can be reused on multiple elements."],
    ["How do you link an external CSS file named style.css?", "<link rel=\"stylesheet\" href=\"style.css\">"],
    ["What does a link with href=\"#about\" do?", "Navigates to the element whose ID is about on the current page."],
    ["What is the CSS box model?", "Content surrounded by padding, border and margin."],
    ["What does box-sizing: border-box do?", "Includes padding and border in an element's specified width and height."],
    ["What does display: flex do?", "Establishes a flex container for one-dimensional alignment and layout."],
    ["What does justify-content control in Flexbox?", "The distribution of free space and alignment along the main axis."],
    ["What does align-items control in Flexbox?", "Item alignment along the cross axis."],
    ["What does display: grid do?", "Establishes a grid container for two-dimensional layout."],
    ["What does grid-template-columns: repeat(3, 1fr) define?", "Three flexible column tracks with equal fractional factors."],
    ["What is a media query?", "A CSS rule that conditionally applies styles based on characteristics such as viewport width."],
    ["What is responsive web design?", "Designing layouts that adapt to different screens and viewport sizes."],
    ["How is a CSS custom property such as --accent accessed?", "With var(--accent)."],
    ["What is the DOM?", "The Document Object Model, which represents a document as objects JavaScript can access."],
    ["How do you select an HTML element with ID theme-toggle in JavaScript?", "document.getElementById(\"theme-toggle\")."],
    ["What does document.querySelector(\".card\") return?", "The first matching element, or null if none matches."],
    ["What does querySelectorAll(\".card\") return?", "A static NodeList containing all matching elements."],
    ["How do you change an element's plain text safely?", "Assign to element.textContent."],
    ["What does classList.toggle(\"active\") do?", "Adds the active class if absent or removes it if present."],
    ["What is an event listener?", "A function registered to run in response to a specified event."],
    ["What does event.preventDefault() do?", "Cancels a cancelable event's default browser action."],
    ["What does filter() return in JavaScript?", "A new array of elements for which the callback returns a truthy value."],
    ["What does map() return in JavaScript?", "A new array containing the results of applying a callback to each occupied array position."],
    ["What is the difference between let and const?", "let permits reassignment; const prevents rebinding the variable after initialization."],
    ["What is a JavaScript object?", "A value that can contain properties identified by keys."],
    ["What is JSON?", "A text format for representing structured data using objects, arrays and primitive values."],
    ["What is localStorage used for?", "Storing string key-value data for a web origin across page reloads."],
    ["What is an ES module?", "A JavaScript file that can use import and export to share definitions."],
    ["What does an async function return?", "A Promise."],
    ["What does await do inside an async function?", "Pauses that function until a Promise settles, without blocking the entire JavaScript environment."],
    ["What is the Fetch API used for?", "Making network requests and handling responses in JavaScript."],
    ["What is HTTP?", "A protocol for transferring requests and responses between web clients and servers."],
    ["What is the usual purpose of an HTTP GET request?", "Retrieving a representation of a resource."],
    ["What is the usual purpose of an HTTP POST request?", "Sending data to a resource for processing, often creating something."],
    ["What does HTTP 404 mean?", "The requested resource was not found."],
    ["What does HTTP 500 mean?", "The server encountered an unexpected error."],
    ["What is a backend?", "The server-side part of an application that handles logic, data or services beyond the browser."],
    ["What is Git?", "A distributed version control system."],
    ["What is the difference between git add and git commit?", "git add stages changes; git commit records staged changes in repository history."],
    ["What does git push do?", "Sends local commits and associated references to a remote repository, subject to permissions and update rules."],
    ["What is .gitignore used for?", "Configuring patterns for files Git should ignore when they are not already tracked."],
    ["What is GitHub Pages useful for?", "Hosting static websites from GitHub repositories."]
  ],
  "Data Analysis": [
    ["What is data analysis?", "Examining, cleaning, transforming and interpreting data to answer questions and support conclusions."],
    ["What is structured data?", "Data organized according to a defined schema, often rows and columns."],
    ["What is unstructured data?", "Data without a fixed tabular schema, such as free text or images."],
    ["What is a categorical variable?", "A variable whose values represent categories or labels."],
    ["What is a numerical variable?", "A variable whose values represent quantities on a numerical scale."],
    ["What is nominal data?", "Categories with no inherent ranking, such as colours."],
    ["What is ordinal data?", "Ordered categories whose differences are not necessarily equal, such as low, medium and high."],
    ["What is discrete numerical data?", "Numerical data with countable possible values, such as the number of students."],
    ["What is continuous numerical data?", "Numerical data modeled as taking values across an interval, such as height."],
    ["What is the difference between population and sample?", "A population is the complete group of interest; a sample is a subset observed or measured."],
    ["What is the mean of 2, 4, 6 and 8?", "5, the sum divided by the number of values."],
    ["What is the median of 1, 3, 7, 9 and 20?", "7, the middle value of the sorted data."],
    ["What is the median of 2, 4, 8 and 10?", "(4 + 8)/2 = 6."],
    ["What is the mode of 1, 2, 2, 3 and 4?", "2, the most frequent value."],
    ["What is the range of 3, 5, 10 and 18?", "18 - 3 = 15."],
    ["What does variance measure?", "Dispersion around the mean, expressed using squared deviations."],
    ["What does standard deviation measure?", "The spread of values around their mean, in the original units."],
    ["What is the interquartile range (IQR)?", "Q3 - Q1, the difference between the third and first quartiles."],
    ["What is an outlier?", "An unusually extreme observation relative to the rest of the data."],
    ["Why should outliers not be removed automatically?", "They may represent genuine events or important information rather than errors."],
    ["What is a missing value?", "A data entry that is unknown, absent or not recorded."],
    ["What is data cleaning?", "Identifying and handling missing, inconsistent, duplicate or erroneous data."],
    ["What is imputation?", "Replacing missing values with estimates using a specified method."],
    ["What is exploratory data analysis (EDA)?", "Summarizing and visualizing data to understand patterns, distributions and potential problems before deeper analysis."],
    ["When is a bar chart appropriate?", "Comparing values across distinct categories."],
    ["When is a histogram appropriate?", "Showing the distribution of a numerical variable using intervals."],
    ["When is a line chart appropriate?", "Showing changes or trends across ordered observations, often time."],
    ["When is a scatter plot appropriate?", "Exploring the relationship between two quantitative variables."],
    ["What does a box plot typically summarize?", "Median, quartiles, whiskers and potentially outliers under a specified plotting convention."],
    ["What is correlation?", "A measure of association between variables; Pearson correlation measures linear association."],
    ["What is the range of Pearson's correlation coefficient?", "-1 to +1, when defined."],
    ["Does correlation prove causation?", "No. Association alone does not establish a causal relationship."],
    ["What is linear regression?", "Modeling a response as a linear combination of predictors and an intercept, usually with an error term."],
    ["What is an independent variable in a regression model?", "A predictor or explanatory variable used to model the response."],
    ["What is a dependent variable in a regression model?", "The response or outcome being modeled."],
    ["What is a residual?", "An observed response minus its fitted value."],
    ["What does a confusion matrix summarize?", "Counts of actual versus predicted classes for a classification model."],
    ["What is SQL used for?", "Querying and managing data in relational database systems."],
    ["Which SQL clause selects columns from a table?", "SELECT."],
    ["What is the purpose of WHERE?", "Filtering rows according to a condition before grouping."],
    ["What does GROUP BY do?", "Groups rows sharing specified values so aggregates can be computed per group."],
    ["What does COUNT(*) return?", "The number of rows in the selected group or result."],
    ["What is the difference between INNER JOIN and LEFT JOIN?", "INNER JOIN returns matching row pairs; LEFT JOIN additionally retains unmatched left rows with NULLs for right-side columns."],
    ["What is a primary key?", "A column or combination of columns identifying a row uniquely and not allowing NULL."],
    ["What is Pandas?", "A Python library for manipulating and analyzing labeled data."],
    ["What is a Pandas DataFrame?", "A two-dimensional labeled data structure with rows and columns."],
    ["How do you load a CSV file into a Pandas DataFrame?", "import pandas as pd; df = pd.read_csv(\"data.csv\")."],
    ["What does df.head() show by default?", "The first five rows of a DataFrame."],
    ["What does df.isna().sum() calculate?", "Missing-value counts for each DataFrame column by default."],
    ["What is a KPI?", "A key performance indicator: a measurable value used to assess progress toward an objective."]
  ]
};

// 500 additional practice cards; separate decks protect existing sessions.
const PRACTICE_CARDS = {
  "C Programming — Practice Set 2": [
    [
      "What does an uninitialized automatic int contain before assignment?",
      "An indeterminate value; reading it can cause undefined behavior."
    ],
    [
      "Which storage duration applies to ordinary local variables?",
      "Automatic storage duration; their lifetime normally ends when the block exits."
    ],
    [
      "What is the initial value of an uninitialized static int?",
      "Zero."
    ],
    [
      "What does a static local variable do across function calls?",
      "Retains its value for the program's lifetime while remaining scoped to its block."
    ],
    [
      "What does extern int total; declare?",
      "An int object with linkage, normally defined elsewhere; this declaration alone does not allocate storage."
    ],
    [
      "What does unsigned arithmetic do when its result exceeds the representable range?",
      "Wraps modulo 2^N, where N is the number of value bits."
    ],
    [
      "What happens on signed integer overflow in C?",
      "Undefined behavior; do not rely on wraparound."
    ],
    [
      "What is the result of (double)5 / 2?",
      "2.5, because the int operand is converted to double."
    ],
    [
      "Why use size_t for array sizes and counts returned by sizeof?",
      "It is the unsigned integer type used to represent object sizes."
    ],
    [
      "Which printf specifier prints a size_t value?",
      "%zu."
    ],
    [
      "Which scanf specifier reads a double?",
      "%lf with a pointer to double; %f in scanf expects float *."
    ],
    [
      "What does printf(\"%.2f\", 3.14159) print?",
      "3.14."
    ],
    [
      "Why prefer fgets to an unbounded %s conversion?",
      "fgets limits the number of bytes read to the buffer capacity minus one and adds a terminator on success."
    ],
    [
      "How can scanf read at most 19 characters into char name[20]?",
      "scanf(\"%19s\", name); check the return value."
    ],
    [
      "How can you inspect whether two C strings contain the same text?",
      "strcmp(a,b) == 0, provided both strings are valid and terminated."
    ],
    [
      "Why is char s[3] = \"cat\"; not a valid null-terminated string?",
      "It stores the three letters with no space for the terminating null character."
    ],
    [
      "What does strchr(s, 'x') return if x is not found?",
      "NULL."
    ],
    [
      "What is short-circuit evaluation in a && b?",
      "b is evaluated only if a is nonzero."
    ],
    [
      "Why is if (p && *p == 7) safer than if (*p == 7 && p)?",
      "It tests p for null before dereferencing it; p must also be valid if non-null."
    ],
    [
      "What does the ternary operator x > y ? x : y return?",
      "The greater value of x and y (either if equal)."
    ],
    [
      "What does break do in a nested loop?",
      "Exits only the nearest enclosing loop or switch."
    ],
    [
      "Why should each loop have a valid termination condition?",
      "To avoid unintended infinite loops and out-of-range operations."
    ],
    [
      "How do you initialize every element of int a[8] to zero?",
      "int a[8] = {0};"
    ],
    [
      "How do you calculate the number of elements of a real array a in its declaring scope?",
      "sizeof a / sizeof a[0]; this does not work when a is a pointer."
    ],
    [
      "What happens to an array parameter declared int a[] in a function?",
      "It is adjusted to int *a; pass the length separately."
    ],
    [
      "How are C multidimensional arrays laid out?",
      "In row-major order, with the last index varying fastest in memory."
    ],
    [
      "What is a one-past-the-end pointer allowed to do?",
      "It may be formed and compared within its array, but must not be dereferenced."
    ],
    [
      "What is the effect of p++ for an int pointer within an array?",
      "Advances p to the next int element, not merely the next byte."
    ],
    [
      "Why must a pointer be initialized before dereferencing?",
      "It must designate a valid live object of a suitable type."
    ],
    [
      "What is a dangling pointer?",
      "A pointer referring to storage whose lifetime has ended."
    ],
    [
      "Why should free(p) be called only for valid allocated pointers (or NULL)?",
      "Freeing invalid, interior, or already freed pointers causes undefined behavior."
    ],
    [
      "How does calloc differ from malloc?",
      "calloc allocates space for an array and initializes all bits of the allocation to zero."
    ],
    [
      "Why use a temporary pointer with realloc?",
      "On failure realloc returns NULL while the old allocation remains valid; a temporary prevents losing its address."
    ],
    [
      "What is a flexible array member?",
      "A final incomplete array member in a struct, used with separately allocated extra storage."
    ],
    [
      "What is a union?",
      "A type whose members overlap in storage; its size is sufficient for its largest member plus any padding."
    ],
    [
      "What is the purpose of typedef?",
      "Creates an alias for an existing type."
    ],
    [
      "What is enum useful for?",
      "Defining named integer constants for a related set of values."
    ],
    [
      "What does const int *p prohibit?",
      "Modifying the pointed-to int through p; p itself may be reassigned."
    ],
    [
      "What does int *const p prohibit?",
      "Reassigning p; the pointed-to int can be changed if it is modifiable."
    ],
    [
      "What is the purpose of a header guard?",
      "Prevents repeated inclusion of a header within a translation unit."
    ],
    [
      "Why parenthesize macro parameters and the expansion, such as #define SQUARE(x) ((x)*(x))?",
      "Prevents unintended operator-precedence effects; avoid side-effecting arguments because they may be evaluated twice."
    ],
    [
      "What is the difference between compiling and linking?",
      "Compilation translates each source file; linking resolves external references and combines object files/libraries."
    ],
    [
      "What does fclose return when successful?",
      "Zero; it returns EOF on error."
    ],
    [
      "Why check fopen before reading a file?",
      "It returns NULL if opening fails."
    ],
    [
      "What is the usual effect of opening a file with mode \"a\"?",
      "Opens or creates a file for writing at the end."
    ],
    [
      "What integer does this C loop leave in sum? int sum=0; for(int i=1;i<=4;i++) sum+=i;",
      "10; it accumulates integers from 1 through 4."
    ],
    [
      "What integer does this C loop leave in sum? int sum=0; for(int i=1;i<=6;i++) sum+=i;",
      "21; it accumulates integers from 1 through 6."
    ],
    [
      "What integer does this C loop leave in sum? int sum=0; for(int i=1;i<=8;i++) sum+=i;",
      "36; it accumulates integers from 1 through 8."
    ],
    [
      "What is count after int count=0; for(int i=0;i<5;i++) { if(i%2==0) count++; }?",
      "3; the loop counts the even integers including zero."
    ],
    [
      "What is count after int count=0; for(int i=0;i<8;i++) { if(i%2==0) count++; }?",
      "4; the loop counts the even integers including zero."
    ],
    [
      "What is count after int count=0; for(int i=0;i<11;i++) { if(i%2==0) count++; }?",
      "6; the loop counts the even integers including zero."
    ],
    [
      "What are the decimal values of 13 & 6, 13 | 6, and 13 ^ 6 in C?",
      "4, 15, and 11, respectively (bitwise AND, OR and XOR)."
    ],
    [
      "What are the decimal values of 9 & 3, 9 | 3, and 9 ^ 3 in C?",
      "1, 11, and 10, respectively (bitwise AND, OR and XOR)."
    ],
    [
      "What are the decimal values of 12 & 10, 12 | 10, and 12 ^ 10 in C?",
      "8, 14, and 6, respectively (bitwise AND, OR and XOR)."
    ],
    [
      "What is the result of 3u << 2 in C?",
      "12; shifting left by 2 positions multiplies this small unsigned value by 4."
    ],
    [
      "What is the result of 5u << 3 in C?",
      "40; shifting left by 3 positions multiplies this small unsigned value by 8."
    ],
    [
      "What is the result of 7u << 1 in C?",
      "14; shifting left by 1 positions multiplies this small unsigned value by 2."
    ],
    [
      "Given int a[]={6,12,18}; int *p=a; what is *(p+1)?",
      "12; the pointer expression accesses a[1]."
    ],
    [
      "Given int a[]={3,8,21}; int *p=a; what is *(p+2)?",
      "21; the pointer expression accesses a[2]."
    ],
    [
      "Given int a[]={7,4,5}; int *p=a; what is *(p+0)?",
      "7; the pointer expression accesses a[0]."
    ],
    [
      "Given int x=3, y=7; int t=x; x=y; y=t; what are x and y?",
      "x=7, y=3; t temporarily stores the initial x."
    ],
    [
      "Given int x=8, y=2; int t=x; x=y; y=t; what are x and y?",
      "x=2, y=8; t temporarily stores the initial x."
    ],
    [
      "Given int x=11, y=11; int t=x; x=y; y=t; what are x and y?",
      "x=11, y=11; t temporarily stores the initial x."
    ],
    [
      "Given int fact(int n) { return n<=1 ? 1 : n*fact(n-1); } what is fact(3)?",
      "6; the function computes factorial."
    ],
    [
      "Given int fact(int n) { return n<=1 ? 1 : n*fact(n-1); } what is fact(5)?",
      "120; the function computes factorial."
    ],
    [
      "Given int fact(int n) { return n<=1 ? 1 : n*fact(n-1); } what is fact(7)?",
      "5040; the function computes factorial."
    ],
    [
      "What does printf(\"%04d\", 3); print?",
      "0003; field width 4, padded with leading zeros."
    ],
    [
      "What does printf(\"%04d\", 5); print?",
      "0005; field width 4, padded with leading zeros."
    ],
    [
      "What does printf(\"%04d\", 9); print?",
      "0009; field width 4, padded with leading zeros."
    ],
    [
      "What is x after int x=2; int *p=&x; *p+=3;",
      "5; modifying *p changes x."
    ],
    [
      "What is x after int x=4; int *p=&x; *p+=3;",
      "7; modifying *p changes x."
    ],
    [
      "What is x after int x=9; int *p=&x; *p+=3;",
      "12; modifying *p changes x."
    ],
    [
      "What does int s=0; for(int i=0;i<5;i++) { if(i==2) break; s+=i; } leave in s?",
      "1; values 0 through 1 are added before break."
    ],
    [
      "What does int s=0; for(int i=0;i<7;i++) { if(i==4) break; s+=i; } leave in s?",
      "6; values 0 through 3 are added before break."
    ],
    [
      "What does int s=0; for(int i=0;i<9;i++) { if(i==6) break; s+=i; } leave in s?",
      "15; values 0 through 5 are added before break."
    ]
  ],
  "Differential Equations — Practice Set 2": [
    [
      "What are the order and degree of (y''')² + y' = x?",
      "Order 3, degree 2."
    ],
    [
      "Why is the degree of sin(y'') + y = 0 undefined?",
      "The equation is not polynomial in its derivatives."
    ],
    [
      "Is x y'' + (1+x²)y' − 4y = cos x linear?",
      "Yes; coefficients depend only on x, and all y terms are linear."
    ],
    [
      "Is y y'' + y' = 0 linear?",
      "No; the coefficient of y'' depends on y."
    ],
    [
      "Is y'' + sin(x)y = 0 homogeneous and linear?",
      "Yes, on any interval where the coefficients are defined."
    ],
    [
      "Form a DE for y = A x + B by eliminating both constants.",
      "Differentiate twice: y'' = 0."
    ],
    [
      "Form a DE for y = A cos x + B sin x.",
      "Differentiate twice: y'' + y = 0."
    ],
    [
      "Verify whether y = x² solves x y' − 2y = 0.",
      "y' = 2x, so x(2x) − 2x² = 0."
    ],
    [
      "Why check equilibrium solutions before dividing by g(y) in a separable equation?",
      "Dividing by g(y) can discard constant solutions for which g(y)=0."
    ],
    [
      "Solve y' = y² for nonzero y.",
      "−1/y = x + C, so y = −1/(x+C), on intervals avoiding the pole. y=0 is also a solution."
    ],
    [
      "Solve y' = (1+y²) cos x.",
      "arctan y = sin x + C, or y = tan(sin x+C) on intervals where defined."
    ],
    [
      "Solve y' = e^(x−y).",
      "e^y = e^x + C; y = ln(e^x+C) wherever the argument is positive."
    ],
    [
      "What condition guarantees local existence and uniqueness for y'=f(x,y) near initial data?",
      "For example, continuity of f and ∂f/∂y in a neighborhood of the initial point."
    ],
    [
      "What is a direction field?",
      "A plot of small slopes f(x,y) showing the local direction of solution curves."
    ],
    [
      "How do you recognize an autonomous first-order equation?",
      "It has the form y'=f(y), with no explicit x dependence."
    ],
    [
      "For y'=y(1−y), what are the equilibrium solutions?",
      "y=0 and y=1."
    ],
    [
      "For y'=−3(y−2), is y=2 stable?",
      "Asymptotically stable: nearby solutions approach 2 as x increases."
    ],
    [
      "Write the standard exponential growth/decay model and solution.",
      "y'=ky gives y=y₀e^(kt); k>0 gives growth, k<0 decay."
    ],
    [
      "What does the carrying capacity K represent in y'=ry(1−y/K)?",
      "The positive equilibrium population limiting growth for typical positive initial data and r>0."
    ],
    [
      "How is a first-order equation a(x)y'+b(x)y=c(x) normalized?",
      "Divide by a(x) on an interval where a(x) is nonzero."
    ],
    [
      "Why multiply a linear ODE by its integrating factor?",
      "It combines μy'+μPy into the derivative (μy)'."
    ],
    [
      "Solve y'+(1/x)y=2, for x>0.",
      "μ=x; (xy)'=2x, so y=x+C/x."
    ],
    [
      "Find an implicit solution of (2xy+1)dx+x²dy=0.",
      "Integrate M with respect to x: x²y+x=C."
    ],
    [
      "Is (y+2x)dx+(x+3y²)dy=0 exact?",
      "Yes; M_y=N_x=1. Potential xy+x²+y³=C."
    ],
    [
      "What is a homogeneous first-order equation in slope form?",
      "y'=F(y/x), often solved using y=vx for x≠0."
    ],
    [
      "Under y=vx, what is y'?",
      "v+xv'."
    ],
    [
      "How do you test a trial particular solution of a nonhomogeneous linear DE?",
      "Differentiate it, substitute into the full equation, then match the forcing term."
    ],
    [
      "When does undetermined coefficients need an extra factor of x in a trial solution?",
      "When a trial term overlaps a homogeneous solution; multiply by x to the required root multiplicity."
    ],
    [
      "What is the condition for using the method of characteristic roots?",
      "A linear homogeneous ODE with constant coefficients."
    ],
    [
      "What is Abel's identity for y''+P(x)y'+Q(x)y=0?",
      "W(x)=C exp(−∫P(x)dx) on an interval of continuous coefficients."
    ],
    [
      "What does a zero Wronskian everywhere imply for two solutions of the same linear homogeneous second-order ODE with continuous normalized coefficients?",
      "They are linearly dependent on the interval."
    ],
    [
      "What is the natural logarithm antiderivative of 1/x on x≠0?",
      "ln|x|+C."
    ],
    [
      "What does the Laplace transform of y'(t) equal?",
      "sY(s)−y(0), assuming the transform exists."
    ],
    [
      "What is the Laplace transform of e^(at)?",
      "1/(s−a), for real s>a."
    ],
    [
      "What is the Laplace transform of 1 for s>0?",
      "1/s."
    ],
    [
      "Solve y′=2xy with y(0)=3.",
      "Separate: ln|y|=2x²/2+C. Thus y=3 exp(1x²)."
    ],
    [
      "Solve y′=3xy with y(0)=2.",
      "Separate: ln|y|=3x²/2+C. Thus y=2 exp(1.5x²)."
    ],
    [
      "Solve y′=4xy with y(0)=5.",
      "Separate: ln|y|=4x²/2+C. Thus y=5 exp(2x²)."
    ],
    [
      "Solve y′=5xy with y(0)=4.",
      "Separate: ln|y|=5x²/2+C. Thus y=4 exp(2.5x²)."
    ],
    [
      "Solve y′+2y=8, y(0)=1.",
      "Equilibrium=4; y=4 − 3e^(−2x)."
    ],
    [
      "Solve y′+3y=12, y(0)=7.",
      "Equilibrium=4; y=4 + 3e^(−3x)."
    ],
    [
      "Solve y′+4y=12, y(0)=2.",
      "Equilibrium=3; y=3 − 1e^(−4x)."
    ],
    [
      "Solve y′+5y=10, y(0)=6.",
      "Equilibrium=2; y=2 + 4e^(−5x)."
    ],
    [
      "Solve y′+(2/x)y=6x, x>0.",
      "Integrating factor x^2; (x^2y)′=6x^3. Hence y=3/2x²+C/x^2."
    ],
    [
      "Solve y′+(3/x)y=8x, x>0.",
      "Integrating factor x^3; (x^3y)′=8x^4. Hence y=8/5x²+C/x^3."
    ],
    [
      "Solve y′+(4/x)y=10x, x>0.",
      "Integrating factor x^4; (x^4y)′=10x^5. Hence y=5/3x²+C/x^4."
    ],
    [
      "Solve y′+(5/x)y=12x, x>0.",
      "Integrating factor x^5; (x^5y)′=12x^6. Hence y=12/7x²+C/x^5."
    ],
    [
      "Solve y″ − 4y′ + 3y=0.",
      "Roots 1, 3. General solution y=C₁e^(1x)+C₂e^(3x)."
    ],
    [
      "Solve y″ − 6y′ + 8y=0.",
      "Roots 2, 4. General solution y=C₁e^(2x)+C₂e^(4x)."
    ],
    [
      "Solve y″ + 5y′ + 4y=0.",
      "Roots -1, -4. General solution y=C₁e^(-1x)+C₂e^(-4x)."
    ],
    [
      "Solve y″ − 1y′ − 6y=0.",
      "Roots -2, 3. General solution y=C₁e^(-2x)+C₂e^(3x)."
    ],
    [
      "Find the general solution of y″ + 6y′+9y=0.",
      "Repeated root r=-3. y=(C₁+C₂x)e^(-3x)."
    ],
    [
      "Find the general solution of y″ + 4y′+4y=0.",
      "Repeated root r=-2. y=(C₁+C₂x)e^(-2x)."
    ],
    [
      "Find the general solution of y″ − 2y′+1y=0.",
      "Repeated root r=1. y=(C₁+C₂x)e^(1x)."
    ],
    [
      "Find the general solution of y″ − 6y′+9y=0.",
      "Repeated root r=3. y=(C₁+C₂x)e^(3x)."
    ],
    [
      "Solve y″ + 2y′+5y=0 using complex roots.",
      "Roots -1±2i; y=e^(-1x)[C₁cos(2x)+C₂sin(2x)]."
    ],
    [
      "Solve y″ − 2y′+5y=0 using complex roots.",
      "Roots 1±2i; y=e^(1x)[C₁cos(2x)+C₂sin(2x)]."
    ],
    [
      "Solve y″ + 4y′+13y=0 using complex roots.",
      "Roots -2±3i; y=e^(-2x)[C₁cos(3x)+C₂sin(3x)]."
    ],
    [
      "Solve y″ − 4y′+5y=0 using complex roots.",
      "Roots 2±1i; y=e^(2x)[C₁cos(1x)+C₂sin(1x)]."
    ],
    [
      "Find an implicit solution of (4xy+1)dx+(2x²+2y)dy=0.",
      "Exact: M_y=N_x=4x; potential 2x²y+x+y²=C."
    ],
    [
      "Find an implicit solution of (6xy+1)dx+(3x²+2y)dy=0.",
      "Exact: M_y=N_x=6x; potential 3x²y+x+y²=C."
    ],
    [
      "Find an implicit solution of (8xy+1)dx+(4x²+2y)dy=0.",
      "Exact: M_y=N_x=8x; potential 4x²y+x+y²=C."
    ],
    [
      "Find an implicit solution of (10xy+1)dx+(5x²+2y)dy=0.",
      "Exact: M_y=N_x=10x; potential 5x²y+x+y²=C."
    ],
    [
      "Use Euler’s method once for y′=x−y, starting at (0,2), h=0.1.",
      "y₁=2+0.1(0−2)=1.8, at x=0.1."
    ],
    [
      "Use Euler’s method once for y′=x−y, starting at (1,1), h=0.2.",
      "y₁=1+0.2(1−1)=1, at x=1.2."
    ],
    [
      "Use Euler’s method once for y′=x−y, starting at (2,3), h=0.1.",
      "y₁=3+0.1(2−3)=2.9, at x=2.1."
    ],
    [
      "Use Euler’s method once for y′=x−y, starting at (1,4), h=0.25.",
      "y₁=4+0.25(1−4)=3.25, at x=1.25."
    ],
    [
      "Find one particular solution of y″+2y=8.",
      "Try constant y_p: 2y_p=8; y_p=4."
    ],
    [
      "Find one particular solution of y″+3y=9.",
      "Try constant y_p: 3y_p=9; y_p=3."
    ],
    [
      "Find one particular solution of y″+4y=20.",
      "Try constant y_p: 4y_p=20; y_p=5."
    ],
    [
      "Find one particular solution of y″+5y=15.",
      "Try constant y_p: 5y_p=15; y_p=3."
    ],
    [
      "Calculate W(e^(1x),e^(4x)).",
      "W=y₁y₂′−y₁′y₂=(4−(1))e^(5x)=3e^(5x)."
    ],
    [
      "Calculate W(e^(2x),e^(5x)).",
      "W=y₁y₂′−y₁′y₂=(5−(2))e^(7x)=3e^(7x)."
    ],
    [
      "Calculate W(e^(-1x),e^(2x)).",
      "W=y₁y₂′−y₁′y₂=(2−(-1))e^(1x)=3e^(1x)."
    ],
    [
      "Calculate W(e^(-2x),e^(-1x)).",
      "W=y₁y₂′−y₁′y₂=(-1−(-2))e^(-3x)=1e^(-3x)."
    ]
  ],
  "Discrete Structures — Practice Set 2": [
    [
      "What is the logical equivalence of p → q using OR and NOT?",
      "¬p ∨ q."
    ],
    [
      "Is (p → q) equivalent to (q → p)?",
      "Not generally; the converse can differ in truth value."
    ],
    [
      "When is the exclusive OR p ⊕ q true?",
      "Exactly one of p and q is true."
    ],
    [
      "Simplify ¬(¬p).",
      "p, by double negation."
    ],
    [
      "Simplify p ∨ (p ∧ q).",
      "p, by absorption."
    ],
    [
      "What is the distributive law for p ∧ (q ∨ r)?",
      "(p ∧ q) ∨ (p ∧ r)."
    ],
    [
      "Negate ∃x (P(x) ∧ Q(x)).",
      "∀x (¬P(x) ∨ ¬Q(x))."
    ],
    [
      "Does ∀x ∃y P(x,y) imply ∃y ∀x P(x,y)?",
      "Not necessarily; the first allows a different y for each x."
    ],
    [
      "What is a counterexample?",
      "A single case where a universal claim fails, which disproves that claim."
    ],
    [
      "What is the fallacy of affirming the consequent?",
      "Inferring p from p→q and q; the inference is not valid in general."
    ],
    [
      "What is the fallacy of denying the antecedent?",
      "Inferring ¬q from p→q and ¬p; the inference is not valid in general."
    ],
    [
      "What is hypothetical syllogism?",
      "From p→q and q→r, infer p→r."
    ],
    [
      "What is a proof by contradiction?",
      "Assume the negation of the claim and derive a contradiction."
    ],
    [
      "What is proof by contraposition?",
      "To establish p→q, prove ¬q→¬p."
    ],
    [
      "What is the difference between ∅ and {∅}?",
      "∅ has zero elements; {∅} has one element, the empty set."
    ],
    [
      "What is a proper subset?",
      "A subset that is not equal to the whole set."
    ],
    [
      "What is set symmetric difference A △ B?",
      "(A\\B) ∪ (B\\A), elements belonging to exactly one of the sets."
    ],
    [
      "If A⊆B, what is A∩B?",
      "A."
    ],
    [
      "What is the cardinality formula for A∪B?",
      "|A|+|B|−|A∩B|."
    ],
    [
      "What is a disjoint family of sets?",
      "A collection in which any two distinct members have empty intersection."
    ],
    [
      "What does g∘f mean?",
      "Apply f first and then g: (g∘f)(x)=g(f(x))."
    ],
    [
      "When does a function possess an inverse on its entire codomain?",
      "When it is bijective."
    ],
    [
      "What is an equivalence class [a] of a relation R?",
      "All elements x such that xRa, for an equivalence relation R."
    ],
    [
      "How do equivalence classes partition a set?",
      "They are nonempty, mutually disjoint, and their union is the set."
    ],
    [
      "What is a Hasse diagram?",
      "A diagram of a finite partial order using cover relations and omitting reflexive/transitive edges."
    ],
    [
      "What is a maximal element in a partially ordered set?",
      "An element with no strictly larger element in the set; it need not be greater than all others."
    ],
    [
      "What is a greatest element?",
      "An element greater than or equal to every element in the partially ordered set."
    ],
    [
      "What is a recurrence relation?",
      "An equation defining sequence terms in terms of earlier terms, together with initial values."
    ],
    [
      "What recurrence describes Fibonacci numbers?",
      "F₀=0, F₁=1, Fₙ=Fₙ₋₁+Fₙ₋₂ for n≥2."
    ],
    [
      "What is strong induction?",
      "Prove a base case and show that assuming all earlier relevant cases implies the next case."
    ],
    [
      "What does a≡b (mod m) mean for positive integer m?",
      "m divides a−b."
    ],
    [
      "What is the greatest common divisor of two integers?",
      "Their largest positive common divisor, when not both zero."
    ],
    [
      "What is the Euclidean algorithm step?",
      "gcd(a,b)=gcd(b,a mod b), until b=0."
    ],
    [
      "What is a prime number?",
      "An integer greater than 1 with exactly two positive divisors, 1 and itself."
    ],
    [
      "What is a simple graph?",
      "An undirected graph without self-loops or multiple edges."
    ],
    [
      "What is a complete graph Kₙ?",
      "A simple graph with an edge between every distinct pair of vertices."
    ],
    [
      "What is a connected graph?",
      "An undirected graph where every pair of vertices is joined by a path."
    ],
    [
      "What is a bipartite graph?",
      "Its vertices split into two disjoint sets with all edges running between the sets."
    ],
    [
      "What is an Euler circuit?",
      "A closed walk using every edge exactly once."
    ],
    [
      "What is a Hamiltonian cycle?",
      "A cycle visiting every vertex exactly once before returning to its start."
    ],
    [
      "What does breadth-first search use to explore vertices?",
      "A queue, exploring vertices by distance from the source in an unweighted graph."
    ],
    [
      "What does depth-first search use conceptually?",
      "A stack or recursion, exploring one branch before backtracking."
    ],
    [
      "What does f(n)=O(g(n)) formally mean?",
      "For sufficiently large n, |f(n)|≤C|g(n)| for some fixed C>0."
    ],
    [
      "What does Θ(g(n)) describe for a nonnegative complexity function?",
      "An asymptotically tight bound, with positive upper and lower constant multiples of g(n)."
    ],
    [
      "What is the time complexity of binary search on a sorted random-access array?",
      "O(log n)."
    ],
    [
      "If p=F and q=T, evaluate (p→q) ∧ (q→p).",
      "F; the conjunction is equivalent to p↔q."
    ],
    [
      "If p=T and q=F, evaluate (p→q) ∧ (q→p).",
      "F; the conjunction is equivalent to p↔q."
    ],
    [
      "If p=F and q=F, evaluate (p→q) ∧ (q→p).",
      "T; the conjunction is equivalent to p↔q."
    ],
    [
      "How many subsets of a 4-element set contain one specified element?",
      "2^3=8; the other elements may each be included or excluded."
    ],
    [
      "How many subsets of a 5-element set contain one specified element?",
      "2^4=16; the other elements may each be included or excluded."
    ],
    [
      "How many subsets of a 6-element set contain one specified element?",
      "2^5=32; the other elements may each be included or excluded."
    ],
    [
      "If |A|=20, |B|=15, |A∩B|=6, find |A∪B|.",
      "20+15−6=29."
    ],
    [
      "If |A|=14, |B|=18, |A∩B|=9, find |A∪B|.",
      "14+18−9=23."
    ],
    [
      "If |A|=32, |B|=24, |A∩B|=11, find |A∪B|.",
      "32+24−11=45."
    ],
    [
      "How many unordered committees of 2 people can be chosen from 7?",
      "C(7,2)=21."
    ],
    [
      "How many unordered committees of 3 people can be chosen from 8?",
      "C(8,3)=56."
    ],
    [
      "How many unordered committees of 4 people can be chosen from 10?",
      "C(10,4)=210."
    ],
    [
      "In how many ways can 2 distinct ordered positions be filled from 6 people without repeats?",
      "P(6,2)=30."
    ],
    [
      "In how many ways can 3 distinct ordered positions be filled from 7 people without repeats?",
      "P(7,3)=210."
    ],
    [
      "In how many ways can 4 distinct ordered positions be filled from 9 people without repeats?",
      "P(9,4)=3024."
    ],
    [
      "Use the Euclidean algorithm to find gcd(84,30).",
      "84 mod 30=24, 30 mod 24=6, 24 mod 6=0. gcd=6."
    ],
    [
      "Use the Euclidean algorithm to find gcd(105,45).",
      "105 mod 45=15, 45 mod 15=0. gcd=15."
    ],
    [
      "Use the Euclidean algorithm to find gcd(132,84).",
      "132 mod 84=48, 84 mod 48=36, 48 mod 36=12, 36 mod 12=0. gcd=12."
    ],
    [
      "Find the least nonnegative residue of 29 modulo 6.",
      "5, the unique equivalent integer in 0 through 5."
    ],
    [
      "Find the least nonnegative residue of -17 modulo 5.",
      "3, the unique equivalent integer in 0 through 4."
    ],
    [
      "Find the least nonnegative residue of 73 modulo 9.",
      "1, the unique equivalent integer in 0 through 8."
    ],
    [
      "How many edges are in a complete undirected graph K_5?",
      "5(5−1)/2=10."
    ],
    [
      "How many edges are in a complete undirected graph K_7?",
      "7(7−1)/2=21."
    ],
    [
      "How many edges are in a complete undirected graph K_9?",
      "9(9−1)/2=36."
    ],
    [
      "If 25 objects are distributed among 4 boxes, what minimum occupancy is guaranteed for at least one box?",
      "ceil(25/4)=7, by the generalized pigeonhole principle."
    ],
    [
      "If 37 objects are distributed among 6 boxes, what minimum occupancy is guaranteed for at least one box?",
      "ceil(37/6)=7, by the generalized pigeonhole principle."
    ],
    [
      "If 101 objects are distributed among 10 boxes, what minimum occupancy is guaranteed for at least one box?",
      "ceil(101/10)=11, by the generalized pigeonhole principle."
    ],
    [
      "How many pairs belong to A×B when |A|=3 and |B|=4?",
      "3×4=12."
    ],
    [
      "How many pairs belong to A×B when |A|=5 and |B|=6?",
      "5×6=30."
    ],
    [
      "How many pairs belong to A×B when |A|=8 and |B|=2?",
      "8×2=16."
    ]
  ],
  "Digital Electronics — Practice Set 2": [
    [
      "Why are digital voltage levels specified as ranges rather than exact voltages?",
      "Real signals vary with noise and tolerances; valid input/output ranges allow reliable logic interpretation."
    ],
    [
      "What is noise margin?",
      "The guaranteed voltage separation between valid output levels and input thresholds, measured separately for high and low."
    ],
    [
      "What is fan-out?",
      "The number of compatible gate inputs an output can reliably drive under specified load and timing conditions."
    ],
    [
      "What does a tri-state buffer's high-impedance state do?",
      "Effectively disconnects the output from the bus so another device can drive it."
    ],
    [
      "Why should ordinary digital outputs not be tied together?",
      "Conflicting driven values can cause excessive current; use proper bus-sharing circuits."
    ],
    [
      "What is BCD?",
      "Binary-coded decimal, representing each decimal digit separately, commonly with four bits."
    ],
    [
      "What BCD code represents decimal 59?",
      "0101 1001."
    ],
    [
      "What is Gray code's key property?",
      "Consecutive codewords differ in exactly one bit."
    ],
    [
      "Why is Gray code useful for position encoders?",
      "Only one bit changes between adjacent positions, reducing ambiguity during transitions."
    ],
    [
      "What does zero extension do to an unsigned binary number?",
      "Adds leading zero bits without changing its numeric value."
    ],
    [
      "How is a signed two's-complement value sign-extended?",
      "Copy its most significant bit into every new higher-order bit."
    ],
    [
      "When does signed two's-complement addition overflow?",
      "When same-sign operands produce a result with the opposite sign."
    ],
    [
      "What is the difference between arithmetic and logical right shifts?",
      "Arithmetic right shift copies the sign bit; logical right shift inserts zeros."
    ],
    [
      "What is the Boolean expression for a two-input XOR using AND, OR and NOT?",
      "A·¬B + ¬A·B."
    ],
    [
      "What is the carry output of a full adder?",
      "Cout=AB+ACin+BCin."
    ],
    [
      "What is the sum output of a full adder?",
      "S=A⊕B⊕Cin."
    ],
    [
      "How can an XOR gate conditionally invert a bit A?",
      "A⊕C equals A when C=0 and ¬A when C=1."
    ],
    [
      "Why is a ripple-carry adder slower for larger word sizes?",
      "Each carry may need to propagate through successive stages."
    ],
    [
      "What is the purpose of a carry-lookahead adder?",
      "Uses generate/propagate logic to compute carries faster than sequential carry propagation."
    ],
    [
      "What does a priority encoder resolve?",
      "Which active input has priority when more than one input is asserted."
    ],
    [
      "What is a multiplexer expression for inputs D0,D1 and select S?",
      "Y=¬S·D0+S·D1."
    ],
    [
      "What is a combinational logic hazard?",
      "An unwanted transient output caused by different path delays."
    ],
    [
      "What does a don't-care condition mean in Boolean minimization?",
      "The output is not specified for that input combination, so either value may simplify the circuit."
    ],
    [
      "Why are K-map row and column labels in Gray-code order?",
      "Adjacent cells must differ by only one variable to simplify terms."
    ],
    [
      "What is setup time for a flip-flop?",
      "The minimum time its input must be stable before the sampling clock edge."
    ],
    [
      "What is hold time?",
      "The minimum time a sampled input must remain stable after the clock edge."
    ],
    [
      "What is metastability?",
      "A temporary uncertain internal state that can occur when timing requirements are violated."
    ],
    [
      "Why synchronize asynchronous signals before using them in a synchronous design?",
      "To reduce the probability that metastability propagates into the receiving logic."
    ],
    [
      "What is a synchronous reset?",
      "A reset applied when the relevant clock edge occurs."
    ],
    [
      "What is an asynchronous reset?",
      "A reset that can take effect without waiting for a clock edge."
    ],
    [
      "What is the invalid input combination of an active-high NOR SR latch?",
      "S=R=1; both outputs are forced low and release may be uncertain."
    ],
    [
      "What is a shift register used for?",
      "Moving stored bits between stages on clock events, such as serial/parallel conversion."
    ],
    [
      "What does a modulus-N counter do?",
      "Cycles through N distinct states before repeating."
    ],
    [
      "What is the difference between a Moore and a Mealy machine?",
      "Moore outputs depend on state; Mealy outputs may also depend on current inputs."
    ],
    [
      "What does a clock enable do?",
      "Controls whether a synchronous register updates on a sampling edge."
    ],
    [
      "Convert decimal 45 to unsigned binary.",
      "101101₂."
    ],
    [
      "Convert decimal 86 to unsigned binary.",
      "1010110₂."
    ],
    [
      "Convert decimal 173 to unsigned binary.",
      "10101101₂."
    ],
    [
      "Convert hexadecimal 2A to decimal.",
      "42."
    ],
    [
      "Convert hexadecimal 77 to decimal.",
      "119."
    ],
    [
      "Convert hexadecimal CB to decimal.",
      "203."
    ],
    [
      "Encode -12 as an 8-bit two’s-complement number.",
      "11110100; encode 256+(-12)=244."
    ],
    [
      "Encode -26 as an 8-bit two’s-complement number.",
      "11100110; encode 256+(-26)=230."
    ],
    [
      "Encode -91 as an 8-bit two’s-complement number.",
      "10100101; encode 256+(-91)=165."
    ],
    [
      "Add binary 1001 and 110 (unlimited bit width).",
      "1111₂, equivalent to decimal 15."
    ],
    [
      "Add binary 1101 and 1011 (unlimited bit width).",
      "11000₂, equivalent to decimal 24."
    ],
    [
      "Add binary 10110 and 10001 (unlimited bit width).",
      "100111₂, equivalent to decimal 39."
    ],
    [
      "Add 100 and 60 with 8-bit two’s-complement arithmetic. Does signed overflow occur?",
      "Low 8 bits: 10100000 (interpreted as -96); signed overflow: yes."
    ],
    [
      "Add -90 and -50 with 8-bit two’s-complement arithmetic. Does signed overflow occur?",
      "Low 8 bits: 01110100 (interpreted as 116); signed overflow: yes."
    ],
    [
      "Add 75 and -30 with 8-bit two’s-complement arithmetic. Does signed overflow occur?",
      "Low 8 bits: 00101101 (interpreted as 45); signed overflow: no."
    ],
    [
      "How many select lines does a 8-to-1 multiplexer require?",
      "log₂(8)=3."
    ],
    [
      "How many select lines does a 16-to-1 multiplexer require?",
      "log₂(16)=4."
    ],
    [
      "How many select lines does a 32-to-1 multiplexer require?",
      "log₂(32)=5."
    ],
    [
      "How many distinct states can an ideal 3-bit binary counter encode?",
      "2^3=8."
    ],
    [
      "How many distinct states can an ideal 5-bit binary counter encode?",
      "2^5=32."
    ],
    [
      "How many distinct states can an ideal 6-bit binary counter encode?",
      "2^6=64."
    ],
    [
      "Find the clock period of a 2 MHz clock.",
      "T=1/f=500 ns."
    ],
    [
      "Find the clock period of a 5 MHz clock.",
      "T=1/f=200 ns."
    ],
    [
      "Find the clock period of a 20 MHz clock.",
      "T=1/f=50 ns."
    ],
    [
      "For half-adder inputs A=0, B=1, find Sum and Carry.",
      "Sum=1, Carry=0."
    ],
    [
      "For half-adder inputs A=1, B=1, find Sum and Carry.",
      "Sum=0, Carry=1."
    ],
    [
      "For half-adder inputs A=1, B=0, find Sum and Carry.",
      "Sum=1, Carry=0."
    ],
    [
      "An ideal JK flip-flop has Q=0, J=1, K=0. Find Q after its active edge.",
      "Q_next=1."
    ],
    [
      "An ideal JK flip-flop has Q=1, J=0, K=1. Find Q after its active edge.",
      "Q_next=0."
    ],
    [
      "An ideal JK flip-flop has Q=0, J=1, K=1. Find Q after its active edge.",
      "Q_next=1."
    ]
  ],
  "Analog Electronics — Practice Set 2": [
    [
      "What is the difference between drift and diffusion currents in semiconductors?",
      "Drift is caused by an electric field; diffusion is caused by a carrier concentration gradient."
    ],
    [
      "What is electron-hole recombination?",
      "An electron fills a hole, removing both as mobile charge carriers."
    ],
    [
      "What is the mass-action law for a semiconductor at thermal equilibrium?",
      "np=nᵢ², where n and p are electron and hole concentrations."
    ],
    [
      "What happens to intrinsic carrier concentration as temperature increases?",
      "It generally rises strongly as more carriers are thermally generated."
    ],
    [
      "What is the Fermi level?",
      "An energy parameter describing the electron occupation probability at thermal equilibrium."
    ],
    [
      "What creates junction capacitance in a reverse-biased PN junction?",
      "Separated ionized charges on each side of its depletion region."
    ],
    [
      "What is diffusion capacitance in a forward-biased diode?",
      "Incremental capacitance associated with stored injected minority carriers."
    ],
    [
      "How does a Schottky diode differ structurally from a PN junction diode?",
      "It uses a metal-semiconductor junction and is generally a majority-carrier device."
    ],
    [
      "What distinguishes Zener and avalanche breakdown mechanisms?",
      "Zener breakdown is predominantly tunneling; avalanche involves impact ionization."
    ],
    [
      "Why is a resistor used in series with an LED?",
      "To limit forward current and prevent device damage."
    ],
    [
      "What is peak inverse voltage (PIV) in a rectifier?",
      "The maximum reverse voltage a diode experiences in operation."
    ],
    [
      "What is the approximate peak output of a bridge rectifier with a 10 V peak input and two 0.7 V conducting diodes?",
      "10−1.4=8.6 V under the constant-drop model."
    ],
    [
      "How does increasing load current affect ripple with a fixed smoothing capacitor?",
      "Ripple usually increases because the capacitor discharges faster between charging peaks."
    ],
    [
      "What is the approximate small-ripple relation for a capacitor-input rectifier?",
      "ΔV≈I_load/(f_ripple C)."
    ],
    [
      "What does Kirchhoff's current law state?",
      "The algebraic sum of currents entering or leaving a node is zero."
    ],
    [
      "What does Kirchhoff's voltage law state in a lumped circuit without unmodeled induced EMF?",
      "The algebraic sum of voltages around a closed loop is zero."
    ],
    [
      "What is a Thévenin equivalent circuit?",
      "An ideal voltage source Vth in series with an equivalent resistance Rth at a pair of terminals."
    ],
    [
      "What is a Norton equivalent circuit?",
      "An ideal current source In in parallel with resistance Rn at a pair of terminals."
    ],
    [
      "What is BJT common-base current gain α?",
      "α=I_C/I_E in the usual forward-active current-gain model."
    ],
    [
      "How are α and β related in the forward-active BJT model?",
      "α=β/(β+1), and β=α/(1−α)."
    ],
    [
      "What is the Early effect in a BJT?",
      "Base-width modulation that causes collector current to depend on collector-emitter voltage in the active region."
    ],
    [
      "What is thermal runaway in a transistor?",
      "A reinforcing rise in temperature and dissipation that can lead to failure without suitable stabilization."
    ],
    [
      "Why use a voltage-divider bias with an emitter resistor?",
      "To make the DC operating point less sensitive to transistor gain and temperature changes."
    ],
    [
      "What is the purpose of an emitter bypass capacitor?",
      "Reduces AC emitter degeneration over a frequency range while retaining DC bias stabilization."
    ],
    [
      "Why are coupling capacitors used between amplifier stages?",
      "Pass AC signals while blocking DC bias differences."
    ],
    [
      "What is BJT small-signal transconductance approximately?",
      "g_m=I_C/V_T in forward-active operation."
    ],
    [
      "What is the input resistance rπ in the hybrid-π BJT model?",
      "rπ≈β/g_m."
    ],
    [
      "Why does a transistor amplifier clip?",
      "The signal drives it beyond its usable active-region or supply-voltage limits."
    ],
    [
      "What is a MOSFET?",
      "A field-effect transistor controlled by a gate electric field, usually with a very high DC gate resistance."
    ],
    [
      "What does enhancement-mode mean for an n-channel MOSFET?",
      "A conducting channel must be induced by sufficient positive gate-to-source voltage."
    ],
    [
      "What is the function of negative feedback in an amplifier?",
      "Often stabilizes gain, reduces distortion and changes bandwidth and impedances, subject to circuit design."
    ],
    [
      "What conditions support the ideal op-amp virtual-short approximation?",
      "Stable negative feedback, unsaturated output, and operation within the usable frequency range."
    ],
    [
      "What is an op-amp's common-mode rejection ratio (CMRR)?",
      "The ratio of differential gain to common-mode gain, often expressed in dB."
    ],
    [
      "What is a comparator used for?",
      "Produces a binary-like output indicating which of two input voltages is greater."
    ],
    [
      "What does hysteresis achieve in a Schmitt trigger?",
      "Uses different rising and falling switching thresholds to reduce noise-induced toggling."
    ],
    [
      "A 2.0 V LED is connected in series with 470 Ω across 9 V DC. Estimate current.",
      "I=(9−2.0)/470≈14.9 mA (constant-drop model)."
    ],
    [
      "A 2.0 V LED is connected in series with 220 Ω across 5 V DC. Estimate current.",
      "I=(5−2.0)/220≈13.6 mA (constant-drop model)."
    ],
    [
      "A 2.0 V LED is connected in series with 1000 Ω across 12 V DC. Estimate current.",
      "I=(12−2.0)/1000≈10 mA (constant-drop model)."
    ],
    [
      "An unloaded divider has V_in=12 V, upper R=2000 Ω, lower R=1000 Ω. Find output to ground.",
      "Vout=12×1000/(2000+1000)=4 V."
    ],
    [
      "An unloaded divider has V_in=10 V, upper R=3300 Ω, lower R=2200 Ω. Find output to ground.",
      "Vout=10×2200/(3300+2200)=4 V."
    ],
    [
      "An unloaded divider has V_in=5 V, upper R=1000 Ω, lower R=1000 Ω. Find output to ground.",
      "Vout=5×1000/(1000+1000)=2.5 V."
    ],
    [
      "For a forward-active BJT with β=80, I_B=25 μA, estimate I_C and I_E.",
      "I_C=2 mA; I_E=(β+1)I_B=2.025 mA."
    ],
    [
      "For a forward-active BJT with β=120, I_B=15 μA, estimate I_C and I_E.",
      "I_C=1.8 mA; I_E=(β+1)I_B=1.815 mA."
    ],
    [
      "For a forward-active BJT with β=150, I_B=30 μA, estimate I_C and I_E.",
      "I_C=4.5 mA; I_E=(β+1)I_B=4.53 mA."
    ],
    [
      "A low-side NPN switch drives a 1000 Ω collector resistor from 5 V. If saturated at V_CE=0.2 V, estimate I_C.",
      "(5−0.2)/1000≈4.8 mA; assumes adequate base drive."
    ],
    [
      "A low-side NPN switch drives a 2200 Ω collector resistor from 9 V. If saturated at V_CE=0.2 V, estimate I_C.",
      "(9−0.2)/2200≈4 mA; assumes adequate base drive."
    ],
    [
      "A low-side NPN switch drives a 3300 Ω collector resistor from 12 V. If saturated at V_CE=0.2 V, estimate I_C.",
      "(12−0.2)/3300≈3.58 mA; assumes adequate base drive."
    ],
    [
      "An ideal inverting op-amp has R_in=1000 Ω and R_f=4700 Ω. Find closed-loop voltage gain.",
      "A_v=−R_f/R_in≈-4.7 V/V (linear negative-feedback operation)."
    ],
    [
      "An ideal inverting op-amp has R_in=2200 Ω and R_f=10000 Ω. Find closed-loop voltage gain.",
      "A_v=−R_f/R_in≈-4.55 V/V (linear negative-feedback operation)."
    ],
    [
      "An ideal inverting op-amp has R_in=10000 Ω and R_f=100000 Ω. Find closed-loop voltage gain.",
      "A_v=−R_f/R_in≈-10 V/V (linear negative-feedback operation)."
    ],
    [
      "An ideal non-inverting op-amp has R_g=1000 Ω to ground, R_f=9000 Ω feedback. Find voltage gain.",
      "1+R_f/R_g=10 V/V (assuming unsaturated operation)."
    ],
    [
      "An ideal non-inverting op-amp has R_g=2200 Ω to ground, R_f=6600 Ω feedback. Find voltage gain.",
      "1+R_f/R_g=4 V/V (assuming unsaturated operation)."
    ],
    [
      "An ideal non-inverting op-amp has R_g=4700 Ω to ground, R_f=4700 Ω feedback. Find voltage gain.",
      "1+R_f/R_g=2 V/V (assuming unsaturated operation)."
    ],
    [
      "Calculate the −3 dB cutoff of a first-order RC low-pass with R=1000 Ω, C=100 nF.",
      "f_c=1/(2πRC)≈1592 Hz."
    ],
    [
      "Calculate the −3 dB cutoff of a first-order RC low-pass with R=4700 Ω, C=10 nF.",
      "f_c=1/(2πRC)≈3386 Hz."
    ],
    [
      "Calculate the −3 dB cutoff of a first-order RC low-pass with R=10000 Ω, C=1000 nF.",
      "f_c=1/(2πRC)≈15.92 Hz."
    ],
    [
      "Estimate capacitor-filter ripple with I_load=10 mA, ripple frequency=100 Hz and C=1000 μF.",
      "ΔV≈I/(fC)≈0.1 V peak-to-peak under the small-ripple approximation."
    ],
    [
      "Estimate capacitor-filter ripple with I_load=20 mA, ripple frequency=120 Hz and C=470 μF.",
      "ΔV≈I/(fC)≈0.355 V peak-to-peak under the small-ripple approximation."
    ],
    [
      "Estimate capacitor-filter ripple with I_load=5 mA, ripple frequency=100 Hz and C=220 μF.",
      "ΔV≈I/(fC)≈0.227 V peak-to-peak under the small-ripple approximation."
    ],
    [
      "Estimate BJT g_m at I_C=0.5 mA and V_T=26 mV.",
      "g_m≈I_C/V_T=19.2 mS."
    ],
    [
      "Estimate BJT g_m at I_C=1 mA and V_T=26 mV.",
      "g_m≈I_C/V_T=38.5 mS."
    ],
    [
      "Estimate BJT g_m at I_C=2 mA and V_T=26 mV.",
      "g_m≈I_C/V_T=76.9 mS."
    ],
    [
      "A resistive load carries 20 mA with 3 V across it. Find its dissipated power.",
      "P=VI=60 mW."
    ],
    [
      "A resistive load carries 15 mA with 6 V across it. Find its dissipated power.",
      "P=VI=90 mW."
    ],
    [
      "A resistive load carries 10 mA with 9 V across it. Find its dissipated power.",
      "P=VI=90 mW."
    ]
  ],
  "Python Programming — Practice Set 2": [
    [
      "What is the difference between mutability and immutability?",
      "Mutable objects can change in place; immutable objects cannot."
    ],
    [
      "Which of list, tuple, dict and set are mutable?",
      "list, dict and set are mutable; tuple is immutable (its contents may reference mutable objects)."
    ],
    [
      "If a=[1,2]; b=a; b.append(3), what is a?",
      "[1,2,3], because a and b refer to the same list."
    ],
    [
      "How can you make a shallow copy of a list named a?",
      "a.copy() or a[:]."
    ],
    [
      "What is a shallow copy's limitation with nested mutable objects?",
      "The outer container is new, but nested objects are shared."
    ],
    [
      "What does a deep copy attempt to do?",
      "Recursively copies contained objects, avoiding shared mutable subobjects where possible."
    ],
    [
      "What does enumerate(items) yield?",
      "Pairs of index and item, starting at index 0 by default."
    ],
    [
      "What does zip(a,b) yield by default?",
      "Pairs of corresponding elements, stopping at the shortest iterable."
    ],
    [
      "What is iterable unpacking?",
      "Assigning values from an iterable to multiple targets, such as x,y=(2,3)."
    ],
    [
      "What does *rest capture in first,*rest=[1,2,3]?",
      "[2,3], the remaining items as a list."
    ],
    [
      "How do you specify a default parameter in a function?",
      "For example, def greet(name=\"friend\"): ..."
    ],
    [
      "Why avoid a mutable default argument such as def f(items=[])?",
      "It is evaluated once when the function is defined and shared across calls."
    ],
    [
      "What do *args and **kwargs collect in function definitions?",
      "Extra positional arguments as a tuple and extra keyword arguments as a dict."
    ],
    [
      "What is Python's LEGB name lookup order?",
      "Local, Enclosing, Global, Builtins."
    ],
    [
      "What is a generator function?",
      "A function containing yield that returns an iterator and produces values lazily."
    ],
    [
      "What is the difference between yield and return in a generator?",
      "yield suspends and can resume execution; return terminates the generator."
    ],
    [
      "What does a dictionary comprehension look like?",
      "{x: x*x for x in range(4)} maps each x to its square."
    ],
    [
      "What is the difference between list.sort() and sorted(list)?",
      "sort() modifies the list and returns None; sorted() returns a new sorted list."
    ],
    [
      "What does sorted(records,key=lambda r:r[\"name\"]) do?",
      "Returns records sorted by their name values."
    ],
    [
      "Why use a set for membership tests?",
      "It often provides average O(1) lookup for hashable elements."
    ],
    [
      "What do a & b and a | b do for sets?",
      "Compute intersection and union, respectively."
    ],
    [
      "What happens when you access a missing key with d[key]?",
      "A KeyError is raised."
    ],
    [
      "What is an f-string?",
      "A formatted string literal, for example f\"Total: {total:.2f}\"."
    ],
    [
      "What does str.strip() remove by default?",
      "Leading and trailing whitespace."
    ],
    [
      "What does \",\".join([\"a\",\"b\",\"c\"]) return?",
      "\"a,b,c\"."
    ],
    [
      "What does \"cat,dog\".split(\",\") return?",
      "[\"cat\",\"dog\"]."
    ],
    [
      "Why catch a specific exception such as ValueError instead of a broad except?",
      "Avoids hiding unexpected errors and handles the intended failure explicitly."
    ],
    [
      "When does the else block of try/except/else execute?",
      "If the try block finishes normally without raising an exception."
    ],
    [
      "What is a context manager?",
      "An object used with with to manage setup and cleanup of resources."
    ],
    [
      "Why use if __name__ == \"__main__\":?",
      "Runs entry-point code when a file is executed directly rather than imported as a module."
    ],
    [
      "What is inheritance in Python classes?",
      "A derived class can reuse and override behavior from a base class."
    ],
    [
      "What does super() provide in a class method?",
      "A proxy for accessing the next implementation in the method resolution order."
    ],
    [
      "What is a @property used for?",
      "Exposes a method as attribute-style access, often for computed or validated values."
    ],
    [
      "What is the purpose of assert in Python?",
      "Checks a development-time condition and raises AssertionError if false; it may be disabled with optimization."
    ],
    [
      "What does json.loads(text) do?",
      "Parses JSON text into corresponding Python objects."
    ],
    [
      "What is [n*n for n in range(6) if n%2==1]?",
      "[1, 9, 25]."
    ],
    [
      "What is list(range(2,11,3))?",
      "[2, 5, 8]."
    ],
    [
      "What is \"recall\"[::-1]?",
      "\"llacer\", the reversed string."
    ],
    [
      "What is [1,2]+[3,4]?",
      "[1, 2, 3, 4]."
    ],
    [
      "What is {1,2,3} - {2,4}?",
      "{1, 3}."
    ],
    [
      "What does list(zip([\"x\",\"y\"],[7,8,9])) return?",
      "[(\"x\", 7), (\"y\", 8)]."
    ],
    [
      "What is sum(x for x in range(1,5))?",
      "10."
    ],
    [
      "What is bool([]), bool(\"0\") in Python?",
      "False, True; an empty list is falsy but a nonempty string is truthy."
    ],
    [
      "What does min([(\"a\",4),(\"b\",2)], key=lambda x:x[1]) return?",
      "(\"b\", 2)."
    ],
    [
      "What are divmod(23,5) and divmod(-7,3)?",
      "(4, 3) and (−3, 2), using floor division."
    ],
    [
      "Given d={\"a\":1}; d.update({\"a\":8,\"b\":2}), what is d?",
      "{\"a\": 8, \"b\": 2}."
    ],
    [
      "What is the result of any([False,0,\"yes\"])?",
      "True; at least one element is truthy."
    ],
    [
      "What is all([]) in Python?",
      "True, because no element is falsy."
    ],
    [
      "What is f\"{3.5:06.2f}\"?",
      "\"003.50\"."
    ],
    [
      "Given a=[1,2,3]; x=a.pop(1), what are x and a?",
      "x=2, a=[1,3]."
    ]
  ],
  "Web Development — Practice Set 2": [
    [
      "Why is a viewport meta tag important on mobile pages?",
      "It tells mobile browsers to use the device width for layout rather than a wide virtual viewport."
    ],
    [
      "Why should related form inputs have associated label elements?",
      "Labels provide accessible names and enlarge the clickable area."
    ],
    [
      "When should button type=\"button\" be used inside a form?",
      "For controls that should not submit the form."
    ],
    [
      "What is the role of the required attribute on form inputs?",
      "Makes the browser require a value before normal form submission; server validation is still necessary."
    ],
    [
      "How can you provide accessible state for an expanded navigation menu?",
      "Use a button with aria-expanded and update the value as the menu opens/closes."
    ],
    [
      "Why use a real button rather than a clickable div?",
      "Buttons have built-in keyboard activation, semantics and focus behavior."
    ],
    [
      "What does the defer attribute do on a classic external script?",
      "Downloads it without blocking HTML parsing and executes it after parsing, before DOMContentLoaded."
    ],
    [
      "What is CSS specificity?",
      "A weighting system for selectors used to resolve conflicting declarations of comparable cascade priority."
    ],
    [
      "Which selector is more specific: #menu or .menu?",
      "#menu, an ID selector."
    ],
    [
      "When do inherited CSS properties pass to children?",
      "When the property is inherited by default or explicitly set to inherit, and no overriding value applies."
    ],
    [
      "What does position: sticky do?",
      "Behaves like relative positioning until a specified scroll threshold, then sticks within its containing scroll area."
    ],
    [
      "Why use overflow-wrap: anywhere for long unbroken text?",
      "Allows breaking long strings to prevent horizontal overflow."
    ],
    [
      "What is the difference between display:none and visibility:hidden?",
      "display:none removes layout participation; visibility:hidden hides the element but normally preserves its space."
    ],
    [
      "What is the difference between rem and em units?",
      "rem refers to the root font size; em generally refers to the element's font size (parent font size when defining font-size)."
    ],
    [
      "How can CSS create columns that adapt to container width?",
      "For example, grid-template-columns: repeat(auto-fit, minmax(min(100%, 250px), 1fr))."
    ],
    [
      "What is prefers-reduced-motion useful for?",
      "Respecting a user's operating-system preference to reduce animations."
    ],
    [
      "What does :focus-visible target?",
      "Elements with focus when the browser determines a visible focus indicator is appropriate."
    ],
    [
      "What is event bubbling?",
      "An event can propagate from its target up through ancestor elements."
    ],
    [
      "What is event delegation?",
      "Handling child events through an ancestor listener, often using event.target.closest()."
    ],
    [
      "What does stopPropagation() do?",
      "Stops further event propagation along the event path; it does not itself cancel default behavior."
    ],
    [
      "What does Array.prototype.reduce() commonly do?",
      "Accumulates array values into a single result using a callback."
    ],
    [
      "What does the spread expression [...items] create?",
      "A new array with the iterable's elements; object references inside remain shared."
    ],
    [
      "What does object destructuring const {name, age}=user do?",
      "Reads name and age properties into local variables."
    ],
    [
      "What does optional chaining obj?.name return if obj is null or undefined?",
      "undefined instead of throwing for the property access."
    ],
    [
      "How does a ?? b differ from a || b?",
      "?? uses b only for null/undefined; || also uses b for other falsy values."
    ],
    [
      "Why are strings such as const url = https://example.com invalid JavaScript?",
      "URL literals are not JavaScript syntax; enclose the URL in quotes."
    ],
    [
      "What does a Promise represent?",
      "The eventual result or failure of asynchronous work."
    ],
    [
      "Why check response.ok after fetch()?",
      "fetch generally fulfills even for HTTP error statuses; response.ok indicates a 2xx response."
    ],
    [
      "What is the difference between sessionStorage and localStorage?",
      "sessionStorage is scoped to a page session; localStorage typically persists across sessions for its origin."
    ],
    [
      "Why should important data be backed up outside browser storage?",
      "Browser storage can be cleared, disabled, unavailable or lost with the device/profile."
    ],
    [
      "What is an origin on the web?",
      "The combination of scheme, host and port."
    ],
    [
      "What is CORS?",
      "A browser-controlled mechanism for allowing specified cross-origin requests and response access."
    ],
    [
      "What is HTTPS?",
      "HTTP communicated over an encrypted, authenticated TLS connection."
    ],
    [
      "What does HTTP 401 commonly indicate?",
      "Authentication is missing or invalid."
    ],
    [
      "What does HTTP 403 commonly indicate?",
      "The server understands the request but refuses authorization."
    ],
    [
      "What does HTTP 429 indicate?",
      "Too many requests; the client has hit a rate limit."
    ],
    [
      "What is REST's idea of a resource?",
      "An identifiable abstraction accessed via a URI and representations through a uniform interface."
    ],
    [
      "What is the difference between authentication and authorization?",
      "Authentication verifies identity; authorization determines allowed operations."
    ],
    [
      "Why is a password never appropriate in frontend JavaScript?",
      "Frontend scripts are delivered to clients and can be inspected by anyone accessing the app."
    ],
    [
      "What is SQL injection prevention's main principle?",
      "Bind user data as parameters in queries instead of concatenating it into SQL syntax."
    ],
    [
      "Why prefer textContent to innerHTML for plain user-provided text?",
      "textContent treats input as text, avoiding unintended HTML parsing."
    ],
    [
      "What does row-level security (RLS) control in a relational backend?",
      "Which table rows a database role or user can read or mutate according to policies."
    ],
    [
      "What is a database foreign key?",
      "A constraint requiring a referenced value to exist in the referenced key, subject to null and configured rules."
    ],
    [
      "Why store timestamps in a consistent timezone such as UTC?",
      "Facilitates comparison and conversion while avoiding ambiguous local times."
    ],
    [
      "What is a React component?",
      "A reusable UI unit that describes what should render based on its props and state."
    ],
    [
      "What is the difference between React props and state?",
      "Props are input from a parent; state is data managed by the component's state mechanism."
    ],
    [
      "Why use stable keys for items in React lists?",
      "They help React match item identities across updates."
    ],
    [
      "What is the purpose of a production build in a frontend project?",
      "Produces deployable, typically bundled and optimized output from source files."
    ],
    [
      "What does git status help you inspect?",
      "The working tree and staging area, including tracked changes and untracked files."
    ],
    [
      "What does a Git branch represent?",
      "A movable reference to a commit, allowing separate lines of changes."
    ]
  ],
  "Data Analysis — Practice Set 2": [
    [
      "What is a data dictionary?",
      "Documentation of fields, types, meanings, units and permissible values."
    ],
    [
      "What is a tidy dataset's usual structure?",
      "Each variable is a column, each observation a row and each observational unit type a table."
    ],
    [
      "What is sampling bias?",
      "Systematic distortion caused by a sampling process that makes the sample unrepresentative of the target population."
    ],
    [
      "What is selection bias?",
      "Systematic differences caused by how observations are included or excluded."
    ],
    [
      "What is a confounding variable?",
      "A variable related to both the exposure/predictor and outcome that can distort their observed association."
    ],
    [
      "What is a census?",
      "An attempt to collect data from every member of a target population."
    ],
    [
      "Why inspect units before combining columns or datasets?",
      "Identical-looking numbers may measure different quantities or scales."
    ],
    [
      "What is the difference between zero and missing data?",
      "Zero is a recorded value; missing means the value is unavailable or unknown."
    ],
    [
      "When is median more robust than mean?",
      "When a distribution is strongly skewed or contains extreme values."
    ],
    [
      "Why is a weighted mean useful?",
      "It gives observations different contributions according to their weights, such as group sizes."
    ],
    [
      "What does a z-score measure?",
      "How many standard deviations an observation lies above or below the mean."
    ],
    [
      "What is a percentile?",
      "A value at or below which a specified proportion of observations lies, under a chosen convention."
    ],
    [
      "What is standardization of a numerical variable?",
      "Often subtracting the mean and dividing by the standard deviation."
    ],
    [
      "What is min-max scaling?",
      "Usually transforming x to (x−min)/(max−min) when max>min."
    ],
    [
      "What is data leakage?",
      "Information unavailable at prediction time improperly entering model training or evaluation."
    ],
    [
      "Why use separate training and test sets?",
      "To evaluate performance on data not used for fitting the model."
    ],
    [
      "What is overfitting?",
      "Learning training-specific noise or details that do not generalize well to new data."
    ],
    [
      "What is precision for a positive class?",
      "TP/(TP+FP), the fraction of predicted positives that are actually positive."
    ],
    [
      "What is recall for a positive class?",
      "TP/(TP+FN), the fraction of actual positives that were found."
    ],
    [
      "What is model accuracy?",
      "Number of correctly classified examples divided by total examples."
    ],
    [
      "Why can accuracy be misleading with imbalanced classes?",
      "Predicting the majority class can achieve high accuracy while failing the minority class."
    ],
    [
      "What is mean absolute error (MAE)?",
      "The average absolute difference between observed and predicted numerical values."
    ],
    [
      "What does RMSE penalize more heavily than MAE?",
      "Large prediction errors, because errors are squared before aggregation."
    ],
    [
      "What does SQL HAVING filter?",
      "Groups after grouping/aggregation, rather than individual source rows."
    ],
    [
      "How does COUNT(column) differ from COUNT(*) in SQL?",
      "COUNT(column) counts non-NULL values; COUNT(*) counts all rows."
    ],
    [
      "What does ORDER BY sales DESC do?",
      "Sorts results by sales from largest to smallest, subject to engine-specific null ordering."
    ],
    [
      "What is a SQL window function?",
      "Computes over related rows while retaining individual result rows, e.g. SUM(amount) OVER (PARTITION BY customer)."
    ],
    [
      "What does DISTINCT do in SELECT DISTINCT city?",
      "Returns unique city values among selected rows."
    ],
    [
      "What does a Pandas df.shape return?",
      "A tuple of row count and column count."
    ],
    [
      "What is the difference between df.loc and df.iloc?",
      "loc selects by labels (or masks); iloc selects by integer position."
    ],
    [
      "What does df.drop_duplicates() do by default?",
      "Returns a DataFrame with duplicate rows removed, keeping the first occurrence."
    ],
    [
      "What does df.groupby(\"category\")[\"sales\"].sum() compute?",
      "Total sales for each category."
    ],
    [
      "When is a logarithmic chart axis useful?",
      "For values spanning orders of magnitude or comparing multiplicative differences, with positive values for ordinary logs."
    ],
    [
      "Why report sample size alongside averages?",
      "It gives context about evidence volume and potential uncertainty."
    ],
    [
      "What is a reproducible analysis?",
      "A documented workflow that can be rerun with the same inputs, code and environment to obtain comparable results."
    ],
    [
      "A student scores 60 on a 20% test and 80 on an 80% exam. What is the weighted score?",
      "0.2×60+0.8×80=76."
    ],
    [
      "Sales increase from GH₵400 to GH₵500. What is the percentage increase?",
      "(500−400)/400×100=25%."
    ],
    [
      "In a survey of 80 records, 12 ages are missing. What percentage is missing?",
      "12/80×100=15%."
    ],
    [
      "Find the population variance of 2,4,6.",
      "Mean=4; [(−2)²+0²+2²]/3=8/3≈2.67."
    ],
    [
      "If x=85, mean=70, standard deviation=10, find z.",
      "z=(85−70)/10=1.5."
    ],
    [
      "If minimum=20, maximum=100 and x=60, find min-max scaled x.",
      "(60−20)/(100−20)=0.5."
    ],
    [
      "A classifier has TP=36, FP=9, FN=4. Find precision and recall.",
      "Precision=36/45=80%; recall=36/40=90%."
    ],
    [
      "With 45 true positives, 35 true negatives, 10 false positives and 10 false negatives, find accuracy.",
      "(45+35)/100=80%."
    ],
    [
      "Actual values are 4,7,10 and predictions are 5,5,13. Find MAE.",
      "(|4−5|+|7−5|+|10−13|)/3=2."
    ],
    [
      "Actual and predicted differences are −2 and 4. Find RMSE.",
      "√[(4+16)/2]=√10≈3.16."
    ]
  ]
};

function makeDeck(name, pairs) {
  return {
    id: uid(),
    name,
    cards: pairs.map(([question, answer]) => ({ id: uid(), question, answer }))
  };
}

export function starterData() {
  return {
    decks: [...Object.entries(STARTER_CARDS), ...Object.entries(PRACTICE_CARDS)].map(([name, pairs]) => makeDeck(name, pairs)),
    selected: null,
    sessions: {},
    theme: "dark",
    starterVersion: STARTER_VERSION
  };
}

// Add only new decks during upgrades; never overwrite a saved deck, card or session.
function addDecks(data, collection, existingNameSuffix) {
  const names = new Set(data.decks.map(deck => deck.name.toLowerCase()));
  for (const [subject, pairs] of Object.entries(collection)) {
    let name = subject;
    if (names.has(name.toLowerCase())) {
      const base = subject + existingNameSuffix;
      name = base;
      let suffix = 2;
      while (names.has(name.toLowerCase())) name = base + " (" + suffix++ + ")";
    }
    data.decks.push(makeDeck(name, pairs));
    names.add(name.toLowerCase());
  }
}

function upgradeStarterDecks(data) {
  const version = data.starterVersion || 0;
  if (version < 2) {
    // Same behavior as the previous version: preserve older and custom decks.
    addDecks(data, STARTER_CARDS, " — 50-card deck");
  }
  if (version < 3) addDecks(data, PRACTICE_CARDS, " — added");
  if (version < STARTER_VERSION) data.starterVersion = STARTER_VERSION;
  return data;
}

export function loadData() {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const data = JSON.parse(raw);
      if (Array.isArray(data.decks) && data.sessions && typeof data.sessions === "object") {
        const previousVersion = data.starterVersion || 0;
        const upgraded = upgradeStarterDecks(data);
        // Persist the migration immediately so new IDs are stable on reload.
        if (previousVersion < STARTER_VERSION) saveData(upgraded);
        return upgraded;
      }
    }
  } catch { /* Storage may be disabled or corrupted. */ }
  return starterData();
}

export function saveData(data) {
  try {
    localStorage.setItem(KEY, JSON.stringify(data));
    return true;
  } catch {
    return false;
  }
}
