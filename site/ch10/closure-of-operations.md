---
title: "CLOSURE OF OPERATIONS"
description: "Tính đóng của phép toán"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Lớp độc lập</span><span class=\"nav-en\">STANDALONE CLASSES</span></span>"
  link: "/ch10/standalone-classes"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Thiết kế khai báo</span><span class=\"nav-en\">Declarative Design</span></span>"
  link: "/ch10/declarative-design"
---

<BiHeading anchor="closure-of-operations" en="CLOSURE OF OPERATIONS" vi="Tính đóng của phép toán" />

<Parallel>
<template #en>

If we take two real numbers and multiply them together, we get another real number. [The real numbers are all the rational numbers and all the irrational numbers.] Because this is always true, we say that the real numbers are "closed under the operation of multiplication": there is no way to escape the set. When you combine any two elements of the set, the result is also included in the set.

</template>
<template #vi>

Nếu lấy hai số thực nhân với nhau, ta được một số thực khác. [Số thực gồm tất cả số hữu tỉ và tất cả số vô tỉ.] Vì điều này luôn đúng, ta nói rằng tập số thực "đóng dưới phép nhân": không có cách nào thoát khỏi tập hợp. Khi bạn kết hợp bất kỳ hai phần tử nào của tập, kết quả cũng nằm trong tập.

</template>
</Parallel>

<Parallel>
<template #en>

-The Math Forum, Drexel University

</template>
<template #vi>

- The Math Forum, Đại học Drexel

</template>
</Parallel>

<Parallel>
<template #en>

Of course, there will be dependencies, and that isn't a bad thing when the dependency is fundamental to the concept. Stripping interfaces down to deal with nothing but primitives can impoverish them. But a lot of unnecessary dependencies, and even entire concepts, get introduced at interfaces.

</template>
<template #vi>

Tất nhiên sẽ có dependency, và đó không phải điều xấu khi dependency là căn bản với khái niệm. Lột interface xuống chỉ còn đối phó với nguyên thủy có thể làm nó nghèo nàn. Nhưng rất nhiều dependency thừa thãi, thậm chí cả khái niệm, lại được đưa vào ngay tại các interface.

</template>
</Parallel>

<Parallel>
<template #en>

**Most interesting objects end up doing things that can't be characterized by primitives alone.**

</template>
<template #vi>

**Hầu hết các object thú vị cuối cùng làm những việc không thể được đặc trưng chỉ bằng nguyên thủy.**

</template>
</Parallel>

<Parallel>
<template #en>

Another common practice in refined designs is what I call "CLOSURE OF OPERATIONS." The name comes from that most refined of conceptual systems, mathematics. 1 + 1 = 2. The addition operation is closed under the set of real numbers. Mathematicians are fanatical about not introducing extraneous concepts, and the property of closure provides them a way of defining an operation without involving any other concepts. We are so accustomed to the refinement of mathematics that it can be hard to grasp how powerful its little tricks are. But this one is used extensively in software designs as well. The basic use of XSLT is to transform one XML document into another XML document. This sort of XSLT operation is closed under the set of XML documents. The property of closure tremendously simplifies the interpretation of an operation, and it is easy to think about chaining together or combining closed operations.

</template>
<template #vi>

Một thông lệ phổ biến khác trong các thiết kế tinh luyện là cái tôi gọi là "CLOSURE OF OPERATIONS". Cái tên đến từ hệ thống khái niệm được tinh luyện nhất: toán học. 1 + 1 = 2. Phép cộng đóng dưới tập số thực. Nhà toán học cuồng tín về việc không đưa khái niệm thừa vào, và tính chất đóng cho họ cách định nghĩa một phép toán mà không lôi kéo khái niệm nào khác. Ta quen với sự tinh luyện của toán học đến mức khó nắm được mấy mẹo nhỏ của nó mạnh đến đâu. Nhưng mẹo này cũng được dùng rộng khắp trong thiết kế phần mềm. Mục đích cơ bản của XSLT là biến một tài liệu XML thành một tài liệu XML khác. Phép toán XSLT kiểu này đóng dưới tập các tài liệu XML. Tính chất đóng đơn giản hóa ghê gớm việc diễn giải một phép toán, và dễ nghĩ đến việc xâu chuỗi hay kết hợp các phép toán đóng.

</template>
</Parallel>

<Parallel>
<template #en>

Therefore:

</template>
<template #vi>

Vậy nên:

</template>
</Parallel>

<Parallel>
<template #en>

Where it fits, define an operation whose return type is the same as the type of its argument(s). If the implementer has state that is used in the computation, then the implementer is effectively an argument of the operation, so the argument(s) and return value should be of the same type as the implementer. Such an operation is closed under the set of instances of that type. A closed operation provides a high-level interface without introducing any dependency on other concepts.

</template>
<template #vi>

Ở nơi khớp, hãy định nghĩa một phép toán có kiểu trả về giống kiểu của tham số. Nếu bên cài đặt có trạng thái được dùng trong phép tính, thì bản thân bên cài đặt hữu hiệu là một tham số của phép toán, nên tham số (hoặc các tham số) và giá trị trả về nên cùng kiểu với bên cài đặt. Một phép toán như vậy đóng dưới tập các instance của kiểu ấy. Phép toán đóng cung cấp một interface cấp cao mà không đưa vào bất kỳ dependency nào tới khái niệm khác.

</template>
</Parallel>

<Parallel>
<template #en>

This pattern is most often applied to the operations of a VALUE OBJECT. Because the life cycle of an ENTITY has significance in the domain, you can't just conjure up a new one to answer a question. There are operations that are closed under an ENTITY type. You could ask an Employee object for its supervisor and get back another Employee. But in general, ENTITIES are not the sort of concepts that are likely to be the result of a computation. So, for the most part, this is an opportunity to look for in the VALUE OBJECTS.

</template>
<template #vi>

Pattern này thường được áp cho thao tác của một VALUE OBJECT. Vì vòng đời của một ENTITY có ý nghĩa trong domain, bạn không thể triệu một ENTITY mới ra chỉ để trả lời một câu hỏi. Có những phép toán đóng dưới một kiểu ENTITY: bạn có thể hỏi một object Employee về người giám sát của nó và nhận về một Employee khác. Nhưng nhìn chung, ENTITY không phải loại khái niệm dễ trở thành kết quả của một phép tính. Cho nên phần lớn, đây là cơ hội để tìm kiếm trong các VALUE OBJECT.

</template>
</Parallel>

<Parallel>
<template #en>

An operation can be closed under an abstract type, in which case specific arguments can be of different concrete classes. After all, addition is closed under real numbers, which can be either rational or irrational.

</template>
<template #vi>

Một phép toán có thể đóng dưới một kiểu trừu tượng, trong trường hợp đó các tham số cụ thể có thể thuộc các class cụ thể khác nhau. Rốt cuộc, phép cộng đóng dưới số thực, mà số thực có thể hữu tỉ hoặc vô tỉ.

</template>
</Parallel>

<Parallel>
<template #en>

As you're experimenting, looking for ways to reduce interdependence and increase cohesion, you sometimes get halfway to this pattern. The argument matches the implementer, but the return type is different, or the return type matches the receiver and the argument is different. These operations are not closed, but they do give some of the advantages of CLOSURE. When the extra type is a primitive or basic library class, it frees the mind almost as much as CLOSURE.

</template>
<template #vi>

Khi bạn thử nghiệm, tìm cách giảm phụ thuộc lẫn nhau và tăng tính gắn kết, đôi khi bạn đi được nửa đường tới pattern này. Tham số khớp bên cài đặt nhưng kiểu trả về khác, hoặc kiểu trả về khớp receiver còn tham số khác. Những phép toán này không đóng, nhưng vẫn cho một phần lợi thế của CLOSURE. Khi kiểu thừa ấy là nguyên thủy hay class thư viện cơ bản, nó giải phóng trí óc gần như bằng CLOSURE.

</template>
</Parallel>

<Parallel>
<template #en>

In the earlier example, the Pigment Color mixedWith() operation was closed under Pigment Colors, and there are several other examples scattered through the book. Here's an example that shows how useful this idea can be, even when true CLOSURE isn't reached.

</template>
<template #vi>

Trong ví dụ trước, phép toán mixedWith() của Pigment Color đóng dưới các Pigment Color, và còn vài ví dụ khác rải khắp sách. Đây là một ví dụ cho thấy ý tưởng này hữu dụng ra sao, ngay cả khi chưa đạt được CLOSURE thực thụ.

</template>
</Parallel>

<BiHeading anchor="closure-of-operations-s1" en="Example" vi="Ví dụ" />

<BiHeading anchor="closure-of-operations-s2" en="Selecting from Collections" vi="Chọn từ các tập hợp" />

<Parallel>
<template #en>

In Java, if you want to select a subset of elements from a Collection, you request an Iterator. Then you iterate through the elements, testing each one, probably accumulating the matches into a new Collection.

</template>
<template #vi>

Trong Java, nếu muốn chọn một tập con phần tử từ một Collection, bạn xin một Iterator. Rồi bạn duyệt qua các phần tử, thử từng cái, nhiều khả năng gom các phần tử khớp vào một Collection mới.

</template>
</Parallel>

<CodeCaption en="Code" vi="Mã lệnh" />

```
Set employees = (some Set of Employee objects);
Set lowPaidEmployees = new HashSet();
Iterator it = employees.iterator();
while (it.hasNext()) {
    Employee anEmployee = it.next();
    if (anEmployee.salary() < 40000) lowPaidEmployees.add(anEmployee);
}
```

<Parallel>
<template #en>

Conceptually, I've selected a subset of a set. What do I need with this extra concept, Iterator, and all its mechanical complexity? In Smalltalk, I would call the "select" operation on the Collection, passing in the test as an argument. The return would be a new Collection containing just the elements that passed the test.

</template>
<template #vi>

Về khái niệm, tôi đã chọn một tập con của một tập. Tôi cần gì đến khái niệm cộng thêm Iterator cùng toàn bộ độ phức tạp máy móc của nó? Trong Smalltalk, tôi sẽ gọi phép toán "select" trên Collection, truyền phép thử vào như một tham số. Giá trị trả về là một Collection mới chứa đúng các phần tử vượt qua phép thử.

</template>
</Parallel>

<CodeCaption en="Code" vi="Mã lệnh" />

```
employees := (some Set of Employee objects). lowPaidEmployees := employees select: [:anEmployee | anEmployee salary < 40000].
```

<Parallel>
<template #en>

The Smalltalk Collections provide other such FUNCTIONS that return derived Collections, which can be of several concrete classes. The operations are not closed, because they take a "block" as an argument. But blocks are a basic library type in Smalltalk, so they don't add to the developer's mental load. Because the return value matches the implementer, they can be strung together, like a series of filters. They are easy to write and easy to read. They do not introduce extraneous concepts that are irrelevant to the problem of selecting subsets.

</template>
<template #vi>

Các Collection của Smalltalk cung cấp thêm những FUNCTION kiểu vậy trả về các Collection suy sinh, có thể thuộc vài class cụ thể. Các phép toán này không đóng, vì chúng nhận một "block" làm tham số. Nhưng block là một kiểu thư viện cơ bản trong Smalltalk, nên không cộng thêm gánh nặng trí óc cho developer. Vì giá trị trả về khớp với bên cài đặt, chúng có thể được xâu chuỗi, như một dải bộ lọc. Chúng dễ viết và dễ đọc. Chúng không đưa vào khái niệm thừa không liên quan tới bài toán chọn tập con.

</template>
</Parallel>

<img class="fig-inline" src="/figs/ch10/misc-051.png" alt="illustration" />

<Parallel>
<template #en>

The patterns presented in this chapter illustrate a general style of design and a way of thinking about design. Making software obvious, predictable, and communicative makes abstraction and encapsulation effective. Models can be factored so that objects are simple to use and understand yet still have rich, high-level interfaces.

</template>
<template #vi>

Các pattern trình bày trong chương này minh họa một phong cách thiết kế chung và một cách nghĩ về thiết kế. Làm phần mềm hiển nhiên, đoán được, và dễ trao đổi khiến trừu tượng hóa và đóng gói trở nên hữu hiệu. Model có thể được phân rã sao cho object đơn giản khi dùng và hiểu, mà vẫn có interface giàu, cấp cao.

</template>
</Parallel>

<Parallel>
<template #en>

These techniques require fairly advanced design skills to apply and sometimes even to write a client. The usefulness of a MODELDRIVEN DESIGN is sensitive to the quality of the detailed design and implementation decisions, and it only takes a few confused developers to derail a project from the goal.

</template>
<template #vi>

Những kỹ thuật này đòi kỹ năng thiết kế khá cao để áp dụng, và đôi khi để cả viết một client. Tính hữu ích của MODEL-DRIVEN DESIGN nhạy với chất lượng của các quyết định thiết kế chi tiết và cài đặt, và chỉ cần vài developer hoang mang cũng đủ làm dự án trượt khỏi mục tiêu.

</template>
</Parallel>

<Parallel>
<template #en>

That said, for the team willing to cultivate its modeling and design skills, these patterns and the way of thinking they reflect yield software that developers can work and rework to create complex software.

</template>
<template #vi>

Nói là vậy, nhưng với nhóm sẵn lòng vun trồng kỹ năng mô hình hóa và thiết kế, các pattern này cùng cách nghĩ phản chiếu trong chúng cho ra phần mềm mà developer có thể làm đi làm lại để tạo nên phần mềm phức tạp.

</template>
</Parallel>

