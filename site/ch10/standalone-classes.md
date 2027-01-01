---
title: "STANDALONE CLASSES"
description: "Lớp độc lập"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Đường bao khái niệm (conceptual contours)</span><span class=\"nav-en\">CONCEPTUAL CONTOURS</span></span>"
  link: "/ch10/conceptual-contours"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Tính đóng của phép toán</span><span class=\"nav-en\">CLOSURE OF OPERATIONS</span></span>"
  link: "/ch10/closure-of-operations"
---

<BiHeading anchor="standalone-classes" en="STANDALONE CLASSES" vi="Lớp độc lập" />

<Parallel>
<template #en>

Interdependencies make models and designs hard to understand. They also make them hard to test and maintain. And interdependencies pile up easily.

</template>
<template #vi>

Sự phụ thuộc lẫn nhau làm model và thiết kế khó hiểu. Nó còn làm chúng khó kiểm thử và khó bảo trì. Và sự phụ thuộc chất đống lên nhau rất dễ.

</template>
</Parallel>

<Parallel>
<template #en>

Every association is, of course, a dependency, and understanding a class requires understanding what it is attached to. Those attached things will be attached to still more things, and they have to be understood too. The type of every argument of every method is also a dependency. So is every return value.

</template>
<template #vi>

Mỗi association dĩ nhiên là một dependency, và hiểu một class đòi hỏi hiểu thứ nó gắn vào. Những thứ được gắn ấy lại gắn thêm những thứ khác nữa, và chúng cũng phải được hiểu. Kiểu của mọi tham số của mọi method cũng là một dependency. Mọi giá trị trả về cũng vậy.

</template>
</Parallel>

<Parallel>
<template #en>

With one dependency, you have to think about two classes at the same time, and the nature of their relationship. With two dependencies, you have to think about each of the three classes, the nature of the class's relationship to each of them, and any relationship they might have to each other. If they in turn have dependencies, you have to be wary of those also. With three dependencies . . . it snowballs.

</template>
<template #vi>

Với một dependency, bạn phải cùng lúc nghĩ về hai class và bản chất quan hệ của chúng. Với hai dependency, bạn phải nghĩ về từng class trong ba class, bản chất quan hệ của class với từng cái, và mọi quan hệ mà chúng có thể có với nhau. Nếu chúng lại có dependency, bạn cũng phải cảnh giác với cả những cái đó. Với ba dependency . . . nó lăn cầu tuyết.

</template>
</Parallel>

<Parallel>
<template #en>

Both MODULES and AGGREGATES are aimed at limiting the web of interdependencies. When a highly cohesive subdomain is carved out into a MODULE, a set of objects are decoupled from the rest of the system, so there are a finite number of interrelated concepts. But even a MODULE can be a lot to think about without an almost fanatical commitment to controlling dependencies within it.

</template>
<template #vi>

Cả MODULE lẫn AGGREGATE đều nhắm vào việc giới hạn mạng lưới phụ thuộc lẫn nhau. Khi một subdomain có tính gắn kết cao được tách thành một MODULE, một tập object được tách rời khỏi phần còn lại của hệ thống, nên chỉ còn một số hữu hạn khái niệm liên quan. Nhưng ngay cả một MODULE cũng đã là nhiều thứ phải nghĩ, nếu thiếu cam kết gần như cuồng tín vào việc kiểm soát dependency bên trong nó.

</template>
</Parallel>

<Parallel>
<template #en>

Even within a MODULE, the difficulty of interpreting a design increases wildly as dependencies are added. This adds to mental overload, limiting the design complexity a developer can handle. Implicit concepts contribute to this load even more than explicit references.

</template>
<template #vi>

Ngay trong một MODULE, độ khó của việc diễn giải thiết kế tăng vọt khi dependency được thêm vào. Điều này cộng thêm vào quá tải trí tuệ, giới hạn độ phức tạp thiết kế mà một developer gánh nổi. Khái niệm ngầm góp vào tải này còn nhiều hơn cả tham chiếu tường minh.

</template>
</Parallel>

<Parallel>
<template #en>

Refined models are distilled until every remaining connection between concepts represents something fundamental to the meaning of those concepts. In an important subset, the number of dependencies can be reduced to zero, resulting in a class that can be fully understood all by itself, along with a few primitives and basic library concepts.

</template>
<template #vi>

Model đã tinh luyện được chưng cất tới mức mọi kết nối còn lại giữa các khái niệm đều đại diện điều gì đó căn bản với ý nghĩa của những khái niệm ấy. Trong một tập con quan trọng, số dependency có thể giảm về không, cho ra một class có thể được hiểu trọn vẹn một mình, cùng vài nguyên thủy và khái niệm thư viện cơ bản.

</template>
</Parallel>

<Parallel>
<template #en>

In every programming environment, a few basics are so pervasive that they are always in mind. For example, in Java development, primitives and a few standard libraries provide basics like numbers, strings, and collections. Practically speaking, "integers" don't add to the intellectual load. Beyond that, every additional concept that has to be held in mind in order to understand an object contributes to mental overload.

</template>
<template #vi>

Trong mọi môi trường lập trình, một số điều cơ bản thấm sâu đến mức luôn có sẵn trong đầu. Chẳng hạn trong phát triển Java, các kiểu nguyên thủy và vài thư viện chuẩn cung cấp các điều cơ bản như số, chuỗi, và tập hợp. Về thực hành, "số nguyên" không cộng thêm gánh nặng trí tuệ. Ngoài cái đó ra, mỗi khái niệm thêm nữa phải giữ trong đầu để hiểu một object đều góp vào quá tải.

</template>
</Parallel>

<Parallel>
<template #en>

Implicit concepts, recognized or unrecognized, count just as much as explicit references. Although we can generally ignore dependencies on primitive values such as integers and strings, we can't ignore what they represent. For example, in the first paint mixing examples, the Paint object held three public integers representing red, yellow, and blue color values. The creation of the Pigment Color object did not increase the number of concepts involved or the dependencies. It did make the ones that were already there more explicit and easier to understand. On the other hand, the Collection size() operation returns an int that is simply a count, the basic meaning of an integer, so no new concept is implied.

</template>
<template #vi>

Khái niệm ngầm, dù được nhận ra hay không, nặng chẳng kém tham chiếu tường minh. Dù ta nhìn chung có thể bỏ qua dependency vào các giá trị nguyên thủy như số nguyên hay chuỗi, ta không thể bỏ qua cái mà chúng đại diện. Chẳng hạn trong các ví dụ pha sơn đầu, object Paint giữ ba số nguyên công khai đại diện giá trị màu đỏ, vàng, xanh. Việc tạo object Pigment Color không làm tăng số khái niệm hay số dependency; nó làm những cái sẵn có tường minh hơn và dễ hiểu hơn. Mặt khác, thao tác size() của Collection trả về một int đơn thuần là phép đếm — nghĩa cơ bản của một số nguyên — nên chẳng có khái niệm mới nào được ngầm vào.

</template>
</Parallel>

<Parallel>
<template #en>

Every dependency is suspect until proven basic to the concept behind the object. This scrutiny starts with the factoring of the model concepts themselves. Then it requires attention to each individual association and operation. Model and design choices can chip away at dependencies-often to zero.

</template>
<template #vi>

Mọi dependency đều đáng nghi cho tới khi được chứng minh là căn bản với khái niệm đứng sau object. Sự thẩm tra này bắt đầu từ việc phân rã chính các khái niệm model. Rồi nó đòi sự chú ý tới từng association và từng thao tác. Các lựa chọn model và thiết kế có thể gọt dần dependency — thường tới được số không.

</template>
</Parallel>

<Parallel>
<template #en>

Low coupling is fundamental to object design. When you can, go all the way. Eliminate all other concepts from the picture. Then the class will be completely self-contained and can be studied and understood alone. Every such self-contained class significantly eases the burden of understanding a MODULE.

</template>
<template #vi>

Coupling thấp là nền tảng của thiết kế object. Khi có thể, hãy đi đến cùng. Loại bỏ mọi khái niệm khác khỏi bức tranh. Khi đó class sẽ hoàn toàn tự chứa và có thể được nghiên cứu, hiểu trọn một mình. Mỗi class tự chứa như thế giảm hẳn gánh nặng khi hiểu một MODULE.

</template>
</Parallel>

<Parallel>
<template #en>

Dependencies on other classes within the same module are less harmful than those outside. Likewise, when two objects are naturally tightly coupled, multiple operations involving the same pair can actually clarify the nature of the relationship. The goal is not to eliminate all dependencies, but to eliminate all nonessential ones. If every dependency can't be eliminated, each one that is removed frees the developer to concentrate on the remaining conceptual dependencies.

</template>
<template #vi>

Dependency vào các class khác cùng module ít hại hơn dependency ra bên ngoài. Tương tự, khi hai object tự nhiên ghép chặt với nhau, nhiều thao tác cùng liên quan đúng cặp ấy thực ra làm sáng rõ bản chất quan hệ. Mục tiêu không phải xóa mọi dependency, mà là xóa mọi dependency không thiết yếu. Nếu không xóa được hết, mỗi cái bị gỡ ra sẽ giải phóng developer để tập trung vào các dependency khái niệm còn lại.

</template>
</Parallel>

<Parallel>
<template #en>

Try to factor the most intricate computations into STANDALONE CLASSES, perhaps by modeling VALUE OBJECTS held by the more connected classes.

</template>
<template #vi>

Hãy cố tách các phép tính rắc rối nhất vào STANDALONE CLASS, có thể bằng cách mô hình hóa các VALUE OBJECT được giữ bởi những class có nhiều kết nối hơn.

</template>
</Parallel>

<Parallel>
<template #en>

The concept of paint is fundamentally related to the concept of color. But color, even of pigment, can be considered without paint. By making these two concepts explicit and distilling the relationship, the remaining one-way association says something important, and the Pigment Color class, where most of the computational complexity lies, can be studied and tested alone.

</template>
<template #vi>

Khái niệm sơn về bản chất liên quan đến khái niệm màu. Nhưng màu, kể cả màu của sắc tố, có thể được nghĩ tới mà không cần sơn. Bằng cách làm hai khái niệm này tường minh và chưng cất quan hệ giữa chúng, association một chiều còn lại nói lên một điều quan trọng, và class Pigment Color — nơi nằm phần lớn độ phức tạp tính toán — có thể được nghiên cứu và kiểm thử một mình.

</template>
</Parallel>



<Parallel>
<template #en>

Low coupling is a basic way to reduce conceptual overload. A STANDALONE CLASS is an extreme of low coupling.

</template>
<template #vi>

Coupling thấp là một cách cơ bản để giảm quá tải khái niệm. STANDALONE CLASS là cực đoan của coupling thấp.

</template>
</Parallel>

<Parallel>
<template #en>

Eliminating dependencies should not mean dumbing down the model by arbitrarily reducing everything to primitives. The final pattern of this chapter, CLOSURE OF OPERATIONS, is an example of a technique for reducing dependency while keeping a rich interface . . . .

</template>
<template #vi>

Loại bỏ dependency không được nghĩa là làm nguội model bằng cách tùy tiện hạ mọi thứ về nguyên thủy. Pattern cuối của chương này, CLOSURE OF OPERATIONS, là ví dụ về một kỹ thuật giảm dependency mà vẫn giữ được interface giàu . . . .

</template>
</Parallel>

