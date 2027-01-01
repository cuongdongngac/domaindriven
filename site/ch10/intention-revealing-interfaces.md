---
title: "INTENTION-REVEALING INTERFACES"
description: "Giao diện bộc lộ ý định"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Chương 10: Thiết kế mềm dẻo (supple design)</span><span class=\"nav-en\">Chapter 10: Supple Design</span></span>"
  link: "/ch10/chapter-intro"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Hàm không có tác dụng phụ</span><span class=\"nav-en\">SIDE-EFFECT-FREE FUNCTIONS</span></span>"
  link: "/ch10/side-effect-free-functions"
---

<BiHeading anchor="intention-revealing-interfaces" en="INTENTION-REVEALING INTERFACES" vi="Giao diện bộc lộ ý định" />

<Parallel>
<template #en>

In domain-driven design, we want to think about meaningful domain logic. Code that produces the effect of a rule without explicitly stating the rule forces us to think of step-by-step software procedures. The same applies to a calculation that just results from running some code, but isn't explicit. Without a clear connection to the model, it is difficult to understand the effect of the code or anticipate the effect of a change. The previous chapter delved into modeling rules and calculations explicitly. Implementing such objects requires a lot of understanding of the gritty details of the calculation or the fine print of the rule. The beauty of objects is their ability to encapsulate all that, so that client code is simple and can be interpreted in terms of higher-level concepts.

</template>
<template #vi>

Trong thiết kế hướng domain, chúng ta muốn suy nghĩ về logic domain có ý nghĩa. Mã nguồn tạo ra tác dụng của một quy tắc mà không phát biểu quy tắc đó tường minh buộc chúng ta phải nghĩ theo từng bước thủ tục phần mềm. Điều tương tự áp dụng cho một phép tính chỉ là kết quả của việc chạy một đoạn mã nào đó mà không hề hiện rõ. Nếu không có mối liên hệ rõ ràng với model, rất khó để hiểu tác dụng của mã nguồn hay dự đoán hậu quả của một thay đổi. Chương trước đã đi sâu vào mô hình hóa các quy tắc và phép tính một cách tường minh. Việc cài đặt những object như vậy đòi hỏi phải hiểu rõ các chi tiết cụ thể của phép tính hay những điều khoản chi tiết của quy tắc. Vẻ đẹp của các object nằm ở khả năng đóng gói tất cả những điều đó, để mã phía client được đơn giản và có thể giải thích theo các khái niệm cấp cao hơn.

</template>
</Parallel>

<Parallel>
<template #en>

But if the interface doesn't tell the client developer what he needs to know in order to use the object effectively, he will have to dig into the internals to understand the details anyway. A reader of the client code will have to do the same. Then most of the value of the encapsulation is lost. We are always fighting cognitive overload: If the client developer's mind is flooded with detail about how a component does its job, his mind isn't clear to work out the intricacies of the client design. This is true even when the same person is playing both roles, developing and using his own code, because even if he doesn't have to learn those details, there is a limit to how many factors he can consider at once.

</template>
<template #vi>

Nhưng nếu interface không cho lập trình viên phía client biết những gì họ cần để sử dụng object hiệu quả, họ vẫn phải đào sâu vào bên trong để hiểu các chi tiết. Người đọc mã phía client cũng sẽ phải làm điều tương tự. Khi đó, phần lớn giá trị của việc đóng gói bị mất đi. Chúng ta luôn phải chiến đấu với tình trạng quá tải nhận thức: nếu tâm trí của lập trình viên phía client bị ngập tràn bởi các chi tiết về cách một thành phần thực hiện công việc của nó, tâm trí đó không còn thoáng để giải quyết những phức tạp trong thiết kế phía client. Điều này đúng ngay cả khi cùng một người đóng cả hai vai—vừa phát triển vừa sử dụng mã của chính mình—bởi dù không cần học các chi tiết đó, số lượng yếu tố mà một người có thể cân nhắc cùng lúc vẫn có giới hạn.

</template>
</Parallel>

<Parallel>
<template #en>

If a developer must consider the implementation of a component in order to use it, the value of encapsulation is lost. If someone other than the original developer must infer the purpose of an object or operation based on its implementation, that new developer may infer a purpose that the operation or class fulfills only by chance. If that was not the intent, the code may work for the moment, but the conceptual basis of the design will have been corrupted, and the two developers will be working at cross-purposes.

</template>
<template #vi>

Nếu một lập trình viên phải xem xét cách cài đặt của một thành phần để sử dụng nó, thì giá trị của việc đóng gói đã mất. Nếu một người khác—không phải tác giả gốc—phải suy ra mục đích của một object hay một thao tác dựa trên cách cài đặt của nó, người đó có thể suy ra một mục đích mà thao tác hay lớp đó chỉ tình cờ đáp ứng được. Nếu đó không phải là dụng ý thực, mã có thể chạy đúng nhất thời, nhưng nền tảng khái niệm của thiết kế đã bị sai lệch, và hai lập trình viên sẽ làm việc theo hai mục đích khác nhau.

</template>
</Parallel>

<Parallel>
<template #en>

To obtain the value of explicitly modeling a concept in the form of a class or method, we must give these program elements names that reflect those concepts. The names of classes and methods are great opportunities for improving communication between developers, and for improving the abstraction of the system.

</template>
<template #vi>

Để tận dụng được giá trị của việc mô hình hóa tường minh một khái niệm dưới dạng lớp hay phương thức, chúng ta phải đặt tên cho các thành phần chương trình đó sao cho phản ánh đúng các khái niệm ấy. Tên của các lớp và phương thức là cơ hội tuyệt vời để cải thiện giao tiếp giữa các lập trình viên và nâng cao tính trừu tượng của hệ thống.

</template>
</Parallel>

<Parallel>
<template #en>

Kent Beck wrote of making method names communicate their purpose with an INTENTION-REVEALING SELECTOR (Beck 1997). All public elements of a design together make up its interface, and the name of each of those elements presents an opportunity to reveal the intention of the design. Type names, method names, and argument names all combine to form an INTENTION-REVEALING INTERFACE.

</template>
<template #vi>

Kent Beck đã viết về việc đặt tên phương thức sao cho truyền đạt mục đích của nó qua INTENTION-REVEALING SELECTOR (Beck 1997). Tất cả các thành phần công khai của một thiết kế cộng lại tạo thành interface của nó, và tên của mỗi thành phần đó là một cơ hội để bộc lộ dụng ý của thiết kế. Tên kiểu, tên phương thức và tên tham số kết hợp với nhau tạo thành giao diện bộc lộ ý định (intention-revealing interface).

</template>
</Parallel>

<Parallel>
<template #en>

Therefore:

</template>
<template #vi>

Vì vậy:

</template>
</Parallel>

<Parallel>
<template #en>

Name classes and operations to describe their effect and purpose, without reference to the means by which they do what they promise. This relieves the client developer of the need to understand the internals. These names should conform to the UBIQUITOUS LANGUAGE so that team members can quickly infer their meaning. Write a test for a behavior before creating it, to force your thinking into client developer mode.

</template>
<template #vi>

Đặt tên cho các lớp và thao tác sao cho mô tả tác dụng và mục đích của chúng, không đề cập đến cơ chế thực hiện. Điều này giải phóng lập trình viên phía client khỏi việc phải hiểu bên trong. Những tên này phải tuân theo ubiquitous language để các thành viên trong nhóm có thể nhanh chóng suy ra ý nghĩa của chúng. Hãy viết test cho một hành vi trước khi tạo nó, để buộc tư duy của bạn chuyển sang góc nhìn của lập trình viên phía client.

</template>
</Parallel>

<Parallel>
<template #en>

All the tricky mechanism should be encapsulated behind abstract interfaces that speak in terms of intentions, rather than means.

</template>
<template #vi>

Tất cả các cơ chế phức tạp nên được đóng gói đằng sau các interface trừu tượng diễn đạt theo ngôn ngữ của dụng ý, chứ không phải của cơ chế thực hiện.

</template>
</Parallel>

<Parallel>
<template #en>

In the public interfaces of the domain, state relationships and rules, but not how they are enforced; describe events and actions, but not how they are carried out; formulate the equation but not the numerical method to solve it. Pose the question, but don't present the means by which the answer shall be found.

</template>
<template #vi>

Trong các interface công khai của domain, hãy phát biểu các mối quan hệ và quy tắc, nhưng không nói cách chúng được thực thi; mô tả các sự kiện và hành động, nhưng không nói chúng được thực hiện như thế nào; đặt ra phương trình nhưng không chỉ ra phương pháp số để giải nó. Đặt câu hỏi, nhưng đừng trình bày cách tìm ra câu trả lời.

</template>
</Parallel>

<BiHeading anchor="intention-revealing-interfaces-s1" en="Example" vi="Ví dụ" />

<BiHeading anchor="intention-revealing-interfaces-s2" en="Refactoring: A Paint-Mixing Application" vi="Tái cấu trúc: ứng dụng pha sơn" />

<Parallel>
<template #en>

A program for paint stores can show a customer the result of mixing standard paints. Here is the initial design, which has a single domain class.

</template>
<template #vi>

Một chương trình dành cho cửa hàng sơn có thể hiển thị cho khách hàng kết quả pha trộn các loại sơn tiêu chuẩn. Dưới đây là thiết kế ban đầu, với một lớp domain duy nhất.

</template>
</Parallel>

<figure id="fig-10-2" data-figs="10.2">
  <img src="/figs/ch10/fig-10-2.png" alt="Fig. 10.2" />
  <figcaption><strong>Fig. 10.2</strong> <br><strong>Hình 10.2</strong> </figcaption>
</figure>

<Parallel>
<template #en>

The only way to even guess what the paint(Paint) method does is to read the code.

</template>
<template #vi>

Cách duy nhất để đoán được phương thức paint(Paint) làm gì là đọc mã nguồn.

</template>
</Parallel>

<CodeCaption en="Code" vi="Mã lệnh" />

```
public void paint(Paint paint) {
    v = v + paint.getV();
    //After mixing, volume is summed // Omitted many lines of complicated color mixing logic // ending with the assignment of
    new r, b, and y values.
}
```

<Parallel>
<template #en>

OK, so it looks like this method combines two Paints together, the result having a larger volume and a mixed color.

</template>
<template #vi>

Vậy là phương thức này có vẻ kết hợp hai đối tượng Paint lại với nhau, cho ra kết quả có thể tích lớn hơn và màu sắc pha trộn.

</template>
</Parallel>

<Parallel>
<template #en>

To shift our perspective, let's write a test for this method. (This code is based on the JUnit test framework.)

</template>
<template #vi>

Để thay đổi góc nhìn, hãy viết một test cho phương thức này. (Mã này dựa trên framework kiểm thử JUnit.)

</template>
</Parallel>

<CodeCaption en="Code" vi="Mã lệnh" />

```
public void testPaint() {
    // Create a pure yellow paint with volume=100
    Paint yellow = new Paint(100.0, 0, 50, 0);
    // Create a pure blue paint with volume=100
    Paint blue = new Paint(100.0, 0, 0, 50);
    // Mix the blue into the yellow
    yellow.paint(blue);
    // Result should be volume of 200.0 of green paint
    assertEquals(200.0, yellow.getV(), 0.01);
    assertEquals(25, yellow.getB());
    assertEquals(25, yellow.getY());
    assertEquals(0, yellow.getR());
}
```

<Parallel>
<template #en>

The passing test is the starting point. It is unsatisfying at this point because the code in the test doesn't tell us what it is doing. Let's rewrite the test to reflect the way we would like to use the Paint objects if we were writing a client application. Initially, this test will fail. In fact, it won't even compile. We are writing it to explore the interface design of the Paint object from the client developer's point of view.

</template>
<template #vi>

Test vừa pass là điểm khởi đầu. Nhưng nó chưa thỏa mãn vì mã trong test không nói lên nó đang làm gì. Hãy viết lại test để phản ánh cách chúng ta muốn sử dụng các đối tượng Paint nếu đang viết một ứng dụng client. Ban đầu, test này sẽ thất bại. Thực ra, nó thậm chí sẽ không biên dịch được. Chúng ta viết nó để khám phá thiết kế interface của đối tượng Paint từ góc nhìn của lập trình viên phía client.

</template>
</Parallel>

<CodeCaption en="Code" vi="Mã lệnh" />

```
public void testPaint() {
    // Start with a pure yellow paint with volume=100
    Paint ourPaint = new Paint(100.0, 0, 50, 0);
    // Take a pure blue paint with volume=100
    Paint blue = new Paint(100.0, 0, 0, 50);
    // Mix the blue into the yellow
    ourPaint.mixIn(blue);
```

<CodeCaption en="Code" vi="Mã lệnh" />

```
// Result should be volume of 200.0 of green paint
assertEquals(200.0, ourPaint.getVolume(), 0.01);
assertEquals(25, ourPaint.getBlue());
assertEquals(25, ourPaint.getYellow());
assertEquals(0, ourPaint.getRed());
}
```

<Parallel>
<template #en>

We should take our time to write a test that reflects the way we would like to talk to these objects. After that, we refactor the Paint class to make the test pass.

</template>
<template #vi>

Chúng ta nên dành thời gian viết một test phản ánh cách chúng ta muốn giao tiếp với các object này. Sau đó, chúng ta tái cấu trúc lớp Paint để test đó pass.

</template>
</Parallel>

<figure id="fig-10-3" data-figs="10.3">
  <img src="/figs/ch10/fig-10-3.png" alt="Fig. 10.3" />
  <figcaption><strong>Fig. 10.3</strong> <br><strong>Hình 10.3</strong> </figcaption>
</figure>

<Parallel>
<template #en>

The new method name may not tell the reader everything about the effect of "mixing in" another Paint (for that we'll need ASSERTIONS, coming up in a few pages). But it will clue the reader in enough to get started using the class, especially with the example the test provides. And it will allow the reader of the client code to interpret the client's intent. In the next few examples in this chapter, we'll refactor this class again to make it even clearer.

</template>
<template #vi>

Tên phương thức mới có thể chưa nói hết mọi thứ về tác dụng của việc "trộn vào" một đối tượng Paint khác (để làm được điều đó, chúng ta sẽ cần đến Assertion, sẽ trình bày sau vài trang). Nhưng nó sẽ gợi ý đủ để người đọc bắt đầu sử dụng lớp, đặc biệt với ví dụ mà test cung cấp. Và nó sẽ cho phép người đọc mã phía client giải thích được dụng ý của client. Trong các ví dụ tiếp theo của chương này, chúng ta sẽ tái cấu trúc lớp này thêm lần nữa để làm cho nó rõ ràng hơn.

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

<img class="fig-inline" src="/figs/ch10/misc-044.png" alt="illustration" />

<img class="fig-inline" src="/figs/ch10/misc-045.png" alt="illustration" />

<Parallel>
<template #en>

Entire subdomains can be carved off into separate modules and encapsulated behind INTENTION-REVEALING INTERFACES. Using such whittling to focus a project and manage the complexity of a large system will be discussed more in Chapter 15, "Distillation," with COHESIVE MECHANISMS and GENERIC SUBDOMAINS.

</template>
<template #vi>

Toàn bộ các subdomain có thể được tách ra thành các module riêng biệt và đóng gói đằng sau các giao diện bộc lộ ý định. Việc sử dụng cách thu hẹp phạm vi như vậy để tập trung dự án và quản lý độ phức tạp của một hệ thống lớn sẽ được thảo luận thêm trong Chương 15, "Chưng cất," với COHESIVE MECHANISMS và GENERIC SUBDOMAINS.

</template>
</Parallel>

<Parallel>
<template #en>

But in the next two patterns, we'll set out to make the consequences of using a method very predictable. Complex logic can be done safely in SIDE-EFFECT-FREE FUNCTIONS. Methods that change system state can be characterized with ASSERTIONS.

</template>
<template #vi>

Nhưng trong hai pattern tiếp theo, chúng ta sẽ đặt mục tiêu làm cho hậu quả của việc sử dụng một phương thức trở nên rất có thể dự đoán trước. Logic phức tạp có thể được thực hiện an toàn trong các hàm không có tác dụng phụ. Các phương thức thay đổi trạng thái hệ thống có thể được mô tả đặc trưng bằng Assertion.

</template>
</Parallel>

