---
title: "ASSERTIONS"
description: "Assertion — khẳng định bất biến"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Hàm không có tác dụng phụ</span><span class=\"nav-en\">SIDE-EFFECT-FREE FUNCTIONS</span></span>"
  link: "/ch10/side-effect-free-functions"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Đường bao khái niệm (conceptual contours)</span><span class=\"nav-en\">CONCEPTUAL CONTOURS</span></span>"
  link: "/ch10/conceptual-contours"
---

<BiHeading anchor="assertions" en="ASSERTIONS" vi="Assertion — khẳng định bất biến" />

<Parallel>
<template #en>

Separating complex computations into SIDE-EFFECT-FREE FUNCTIONS cuts the problem down to size, but there is still a residue of commands on the ENTITIES that produce side effects, and anyone using them must understand their consequences. ASSERTIONS make side effects explicit and easier to deal with.

</template>
<template #vi>

Tách các phép tính phức tạp vào SIDE-EFFECT-FREE FUNCTION thu bài toán về đúng cỡ, nhưng vẫn còn phần dư là các lệnh trên ENTITY tạo side effect, và bất kỳ ai dùng chúng đều phải hiểu hệ quả. ASSERTION làm side effect tường minh và dễ đối phó hơn.

</template>
</Parallel>

<Parallel>
<template #en>

❊ ❊ ❊

</template>
<template #vi>

❊ ❊ ❊

</template>
</Parallel>

<Parallel>
<template #en>

True, a command containing no complex computations may be fairly easy to interpret by inspection. But in a design where larger parts are built of smaller ones, a command may invoke other commands. The developer using the high-level command must understand the consequences of each underlying command. So much for encapsulation. And because object interfaces do not restrict side effects, two subclasses that implement the same interface can have different side effects. The developer using them will want to know which is which to anticipate the consequences. So much for abstraction and polymorphism.

</template>
<template #vi>

Đúng là một lệnh không chứa phép tính phức tạp có thể khá dễ diễn giải bằng cách đọc trực tiếp. Nhưng trong một thiết kế nơi phần lớn được dựng từ phần nhỏ, một lệnh có thể gọi các lệnh khác. Developer dùng lệnh cấp cao phải hiểu hệ quả của từng lệnh nền bên dưới. Khẩu phần của encapsulation đến đó là hết. Và vì interface của object không hạn chế side effect, hai subclass cùng cài một interface có thể có side effect khác nhau. Developer dùng chúng sẽ muốn biết cái nào là cái nào để lường trước hệ quả. Khẩu phần của trừu tượng hóa và đa hình đến đó cũng hết.

</template>
</Parallel>

<Parallel>
<template #en>

When the side effects of operations are only defined implicitly by their implementation, designs with a lot of delegation become a tangle of cause and effect. The only way to understand a program is to trace execution through branching paths. The value of encapsulation is lost. The necessity of tracing concrete execution defeats abstraction.

</template>
<template #vi>

Khi side effect của các thao tác chỉ được định nghĩa ngầm qua cài đặt, thiết kế với nhiều lớp ủy quyền trở thành một mớ nhân-quả rối ren. Cách duy nhất để hiểu một chương trình là lần theo đường thực thi qua các nhánh rẽ. Giá trị của đóng gói bị mất. Sự tất yếu phải lần theo thực thi cụ thể đánh bại trừu tượng hóa.

</template>
</Parallel>

<Parallel>
<template #en>

We need a way of understanding the meaning of a design element and the consequences of executing an operation without delving into its internals. INTENTION-REVEALING INTERFACES carry us part of the way there, but informal suggestions of intentions are not always enough. The "design by contract" school goes the next step, making "assertions" about classes and methods that the developer guarantees will be true. This style is discussed in detail in Meyer 1988. Briefly, "post-conditions" describe the side effects of an operation, the guaranteed outcome of calling a method. "Preconditions" are like the fine print on the contract, the conditions that must be satisfied in order for the post-condition guarantee to hold. Class invariants make assertions about the state of an object at the end of any operation. Invariants can also be declared for entire AGGREGATES, rigorously defining integrity rules.

</template>
<template #vi>

Ta cần một cách hiểu nghĩa của một phần tử thiết kế và hệ quả của việc thực thi một thao tác mà không phải mổ vào nội bộ nó. INTENTION-REVEALING INTERFACE chở ta được một phần đường, nhưng những gợi ý ý đồ phi hình thức không phải lúc nào cũng đủ. Trường phái "design by contract" đi thêm một bước, đưa ra các "assertion" về class và method mà developer bảo đảm sẽ đúng. Phong cách này được bàn chi tiết trong Meyer 1988. Ngắn gọn: "post-condition" mô tả side effect của một thao tác — kết quả được bảo đảm của việc gọi một method. "Pre-condition" giống con chữ nhỏ trong hợp đồng — những điều kiện phải được thỏa mãn để bảo đảm post-condition giữ nguyên. Class invariant đưa assertion về trạng thái của một object sau bất kỳ thao tác nào. Invariant cũng có thể được khai báo cho cả AGGREGATE, định nghĩa một cách nghiêm ngặt các quy tắc toàn vẹn.

</template>
</Parallel>

<Parallel>
<template #en>

All these assertions describe state, not procedures, so they are easier to analyze. Class invariants help characterize the meaning of a class, and simplify the client developer's job by making the objects more predictable. If you trust the guarantee of a post-condition, you don't have to worry about how a method works. The effects of delegations should already be incorporated into the assertions.

</template>
<template #vi>

Tất cả assertion này mô tả trạng thái chứ không thủ tục, nên chúng dễ phân tích hơn. Class invariant giúp đặc trưng hóa nghĩa của một class, và giản tiện việc của developer client bằng cách làm object dễ đoán hơn. Nếu bạn tin bảo đảm của một post-condition, bạn không phải lo method hoạt động ra sao. Hệ quả của các lớp ủy quyền lẽ ra đã được hấp thụ vào assertion.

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

State post-conditions of operations and invariants of classes and AGGREGATES. If ASSERTIONS cannot be coded directly in your programming language, write automated unit tests for them. Write them into documentation or diagrams where it fits the style of the project's development process.

</template>
<template #vi>

Phát biểu post-condition của các thao tác và invariant của các class và AGGREGATE. Nếu ASSERTION không thể được code trực tiếp bằng ngôn ngữ lập trình của bạn, hãy viết unit test tự động cho chúng. Ghi chúng vào tài liệu hay sơ đồ ở nơi khớp với phong cách quy trình phát triển của dự án.

</template>
</Parallel>

<Parallel>
<template #en>

Seek models with coherent sets of concepts, which lead a developer to infer the intended ASSERTIONS, accelerating the learning curve and reducing the risk of contradictory code.

</template>
<template #vi>

Tìm các model có bộ khái niệm mạch lạc, dẫn developer suy ra đúng các ASSERTION định ý, đẩy nhanh đường cong học và giảm rủi ro code mâu thuẫn.

</template>
</Parallel>

<Parallel>
<template #en>

Even though many object-oriented languages don't currently support ASSERTIONS directly, ASSERTIONS are still a powerful way of thinking about a design. Automated unit tests can partially compensate for the lack of language support. Because ASSERTIONS are all in terms of states, rather than procedures, they make tests easy to write. The test setup puts the preconditions in place; then, after execution, the test checks to see if the post-conditions hold.

</template>
<template #vi>

Dù nhiều ngôn ngữ hướng đối tượng hiện chưa hỗ trợ trực tiếp ASSERTION, ASSERTION vẫn là một cách nghĩ mạnh mẽ về thiết kế. Unit test tự động có thể bù một phần chỗ thiếu của ngôn ngữ. Vì ASSERTION đều diễn đạt theo trạng thái chứ không thủ tục, chúng làm test dễ viết. Phần setup của test đặt pre-condition vào đúng chỗ; rồi sau khi thực thi, test kiểm tra xem post-condition có còn giữ.

</template>
</Parallel>

<Parallel>
<template #en>

Clearly stated invariants and pre- and post-conditions allow a developer to understand the consequences of using an operation or object. Theoretically, any noncontradictory set of assertions would work. But humans don't just compile predicates in their heads. They will be extrapolating and interpolating the concepts of the model, so it is important to find models that make sense to people as well as satisfying the needs of the application.

</template>
<template #vi>

Invariant cùng pre-condition và post-condition được phát biểu rõ ràng giúp developer hiểu hệ quả của việc dùng một thao tác hay object. Về lý thuyết, bất kỳ tập assertion nào không mâu thuẫn cũng chạy được. Nhưng con người không chỉ biên dịch vị từ trong đầu. Họ sẽ ngoại suy và nội suy các khái niệm của model, nên điều quan trọng là tìm những model hợp nghĩa với con người, đồng thời thỏa mãn nhu cầu của ứng dụng.

</template>
</Parallel>

<BiHeading anchor="assertions-s1" en="Example" vi="Ví dụ" />

<BiHeading anchor="assertions-s2" en="Back to Paint Mixing" vi="Trở lại với pha sơn" />

<Parallel>
<template #en>

Recall that in the previous example I was concerned about the ambiguity of what happens to the argument of the mixIn(Paint) operation on the Paint class.

</template>
<template #vi>

Nhớ lại rằng ở ví dụ trước, tôi băn khoăn về tính mơ hồ của việc gì sẽ xảy ra với tham số của thao tác mixIn(Paint) trên class Paint.

</template>
</Parallel>

<img class="fig-inline" src="/figs/ch10/misc-047.png" alt="illustration" />

<Parallel>
<template #en>

The receiver's volume is increased by the amount of the argument's volume. Drawing on our general understanding of physical paint, this mixing process should deplete the other paint by the same amount, draining it to zero volume, or eliminating it completely. The current implementation does not modify the argument, and modifying arguments is a particularly risky kind of side effect anyway.

</template>
<template #vi>

Thể tích của receiver tăng thêm đúng lượng thể tích của tham số. Dựa vào hiểu biết chung về sơn vật lý, quá trình trộn này lẽ ra phải cạn kiệt bên sơn kia đúng lượng ấy — rút nó về thể tích không, hoặc loại nó hẳn. Cài đặt hiện tại không sửa tham số, mà việc sửa tham số vốn là loại side effect đặc biệt rủi ro.

</template>
</Parallel>

<Parallel>
<template #en>

To start on a solid footing, let's state the post-condition of the mixIn() method as it is:

</template>
<template #vi>

Để khởi đầu trên nền móng vững, hãy phát biểu post-condition của method mixIn() đúng như nó đang là:

</template>
</Parallel>

<CodeCaption en="Code" vi="Mã lệnh" />

```
After p1.mixIn(p2): p1.volume is increased by amount of p2.volume. p2.volume is unchanged.
```

<Parallel>
<template #en>

The trouble is, developers are going to make mistakes, because these properties don't fit the concepts we have invited them to think about. The straightforward fix would be change the volume of the other paint to zero. Changing an argument is a bad practice, but it would be easy and intuitive. We could state an invariant:

</template>
<template #vi>

Vấn đề là developer sẽ mắc lỗi, vì những tính chất này không khớp với các khái niệm ta đã mời họ nghĩ tới. Cách sửa thẳng nhất là đổi thể tích của bên sơn kia về không. Đổi một tham số là thông lệ xấu, nhưng nó sẽ dễ và trực giác. Ta có thể phát biểu một invariant:

</template>
</Parallel>

<Parallel>
<template #en>

Total volume of paint is unchanged by mixing.

</template>
<template #vi>

Tổng thể tích sơn không đổi vì việc trộn.

</template>
</Parallel>

<Parallel>
<template #en>

But wait! While developers were pondering this option, they made a discovery. It turns out that there was a compelling reason the original designers made it this way. At the end, the program reports the list of unmixed paints that were added. After all, the ultimate purpose of this application is to help a user figure out which paints to put into a mixture.

</template>
<template #vi>

Nhưng khoan! Trong lúc developer đang ngẫm phương án ấy, họ phát hiện ra một điều. Hóa ra có một lý do thuyết phục khiến các nhà thiết kế gốc làm như vậy. Ở cuối, chương trình in ra danh sách các loại sơn chưa trộn đã được thêm vào. Rốt cuộc, mục đích tối thượng của ứng dụng này là giúp người dùng hình dung nên đổ những sơn nào vào một hỗn hợp.

</template>
</Parallel>

<Parallel>
<template #en>

So, to make the volume model logically consistent would make it unsuitable for its application requirements. There seems to be a dilemma. Are we stuck with documenting the weird post-condition and trying to compensate with good communication? Not everything in this world is intuitive, and sometimes that is the best answer. But in this case, the awkwardness seems to point to missing concepts. Let's look for a new model.

</template>
<template #vi>

Vậy là, làm cho model thể tích nhất quán về logic sẽ làm nó không phù hợp với yêu cầu ứng dụng. Có vẻ là một lưỡng nan. Ta có phải chịu cảnh đóng khung cái post-condition kỳ quặc và bù đắp bằng giao tiếp tốt không? Không phải mọi thứ trên đời đều trực giác, và đôi khi đó là câu trả lời tốt nhất. Nhưng ở trường hợp này, sự lóng tay dường như chỉ về một khái niệm còn thiếu. Hãy tìm một model mới.

</template>
</Parallel>

<Parallel>
<template #en>

Figure 10.9

</template>
<template #vi>

Hình 10.9

</template>
</Parallel>

<Parallel>
<template #en>

Figure 10.10

</template>
<template #vi>

Hình 10.10

</template>
</Parallel>

<BiHeading anchor="assertions-s3" en="We Can See Clearly Now" vi="Giờ ta nhìn rõ rồi" />

<Parallel>
<template #en>

As we search for a better model, we have significant advantages over the original designers, because of the knowledge crunching and refactoring to deeper insight that has happened in the interim. For example, we compute color using a SIDE-EFFECT-FREE FUNCTION on a VALUE OBJECT. This means we can repeat the calculation any time we need to. We should take advantage of that.

</template>
<template #vi>

Khi tìm kiếm một model tốt hơn, ta có lợi thế đáng kể so với các nhà thiết kế gốc, nhờ đợt chắt lọc tri thức và tái cấu trúc hướng tới hiểu biết sâu đã diễn ra giữa chừng. Chẳng hạn, ta tính màu bằng một SIDE-EFFECT-FREE FUNCTION trên một VALUE OBJECT. Nghĩa là ta có thể lặp lại phép tính bất cứ lúc nào cần. Ta nên tận dụng điều đó.

</template>
</Parallel>

<Parallel>
<template #en>

We seem to be giving Paint two different basic responsibilities. Let's try splitting them.

</template>
<template #vi>

Có vẻ ta đang giao cho Paint hai trách nhiệm cơ bản khác nhau. Thử tách chúng ra.

</template>
</Parallel>

<img class="fig-inline" src="/figs/ch10/misc-048.png" alt="illustration" />

<Parallel>
<template #en>

Now there is only one command, mixIn(). It just adds an object to a collection, an effect apparent from an intuitive understanding of the model. All other operations are SIDE-EFFECT-FREE FUNCTIONS.

</template>
<template #vi>

Giờ chỉ còn một lệnh duy nhất, mixIn(). Nó chỉ thêm một object vào một tập hợp — một hiệu ứng hiển nhiên từ hiểu trực giác về model. Mọi thao tác còn lại đều là SIDE-EFFECT-FREE FUNCTION.

</template>
</Parallel>

<Parallel>
<template #en>

A test method confirming one of the ASSERTIONS listed in Figure 10.10 could look something like this (using the JUnit test framework):

</template>
<template #vi>

Một method kiểm thử xác nhận một trong các ASSERTION được liệt kê trong Hình 10.10 có thể trông đại loại như sau (dùng framework kiểm thử JUnit):

</template>
</Parallel>

<CodeCaption en="Code" vi="Mã lệnh" />

```
public void testMixingVolume {
    PigmentColor yellow = new PigmentColor(0, 50, 0);
    PigmentColor blue = new PigmentColor(0, 0, 50);
    StockPaint paint1 = new StockPaint(1.0, yellow);
    StockPaint paint2 = new StockPaint(1.5, blue);
    MixedPaint mix = new MixedPaint();
    mix.mixIn(paint1);
    mix.mixIn(paint2);
    assertEquals(2.5, mix.getVolume(), 0.01);
}
```

<Parallel>
<template #en>

This model captures and communicates more of the domain. The invariants and post-conditions make common sense, which will make them easier to maintain and use.

</template>
<template #vi>

Model này ghi nhận và truyền đạt được nhiều hơn của domain. Invariant và post-condition hợp với lẽ thường, điều sẽ giúp chúng dễ bảo trì và dễ dùng hơn.

</template>
</Parallel>

<CodeCaption en="Code" vi="Mã lệnh" />

```
❊ ❊ ❊
```

<Parallel>
<template #en>

The communicativeness of the INTENTION-REVEALING INTERFACES, combined with the predictability given by SIDE-EFFECT-FREE FUNCTIONS and ASSERTIONS, should make encapsulation and abstraction safe.

</template>
<template #vi>

Tính dễ trao đổi của INTENTION-REVEALING INTERFACE, kết hợp với tính đoán được nhờ SIDE-EFFECT-FREE FUNCTION và ASSERTION, sẽ làm cho đóng gói và trừu tượng hóa an toàn.

</template>
</Parallel>

<Parallel>
<template #en>

The next ingredient in recombinable elements is effective decomposition . . . .

</template>
<template #vi>

Thành phần tiếp theo của các phần tử có thể tổ hợp lại là phân rã hữu hiệu . . . .

</template>
</Parallel>

