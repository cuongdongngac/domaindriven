---
title: "Processes as Domain Objects"
description: "Quy trình là đối tượng miền"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Ràng buộc tường minh</span><span class=\"nav-en\">Explicit Constraints</span></span>"
  link: "/ch09/explicit-constraints"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Specification — đặc tả</span><span class=\"nav-en\">SPECIFICATION</span></span>"
  link: "/ch09/specification"
---

<BiHeading anchor="processes-as-domain-objects" en="Processes as Domain Objects" vi="Quy trình là đối tượng miền" />

<Parallel>
<template #en>

Right up front, let's agree that we do not want to make procedures a prominent aspect of our model. Objects are meant to encapsulate the procedures and let us think about their goals or intentions instead.

</template>
<template #vi>

Ngay từ đầu, hãy đồng ý rằng chúng ta không muốn làm cho các thủ tục trở thành khía cạnh nổi bật trong model của mình. Đối tượng được tạo ra để đóng gói các thủ tục đó và cho phép chúng ta suy nghĩ về mục tiêu hoặc ý định của chúng thay vào đó.

</template>
</Parallel>

<Parallel>
<template #en>

What I am talking about here are processes that exist in the domain, which we have to represent in the model. When these emerge, they tend to make for awkward object designs.

</template>
<template #vi>

Điều tôi đang nói đến ở đây là các quy trình tồn tại trong domain, mà chúng ta phải biểu diễn trong model. Khi chúng xuất hiện, chúng có xu hướng tạo ra các thiết kế đối tượng lúng túng.

</template>
</Parallel>

<Parallel>
<template #en>

The first example in this chapter described a shipping system that routed cargo. This routing process was something with business meaning. A SERVICE is one way of expressing such a process explicitly, while still encapsulating the extremely complex algorithms.

</template>
<template #vi>

Ví dụ đầu tiên trong chương này mô tả một hệ thống vận chuyển định tuyến hàng hóa. Quy trình định tuyến này là điều gì đó có ý nghĩa nghiệp vụ. Một SERVICE là một cách thể hiện quy trình như vậy một cách tường minh, trong khi vẫn đóng gói các thuật toán cực kỳ phức tạp.

</template>
</Parallel>

<Parallel>
<template #en>

When there is more than one way to carry out a process, another approach is to make the algorithm itself, or some key part of it, an object in its own right. The choice between processes becomes a choice between these objects, each of which represents a different STRATEGY. (Chapter 12 will look in more detail at the use of STRATEGIES in the domain.)

</template>
<template #vi>

Khi có nhiều hơn một cách thực hiện một quy trình, một cách tiếp cận khác là biến bản thân thuật toán, hoặc một phần then chốt của nó, thành một đối tượng độc lập. Sự lựa chọn giữa các quy trình trở thành sự lựa chọn giữa các đối tượng này, mỗi đối tượng đại diện cho một STRATEGY khác nhau. (Chương 12 sẽ xem xét chi tiết hơn về việc sử dụng STRATEGY trong domain.)

</template>
</Parallel>

<Parallel>
<template #en>

The key to distinguishing a process that ought to be made explicit from one that should be hidden is simple: Is this something the domain experts talk about, or is it just part of the mechanism of the computer program?

</template>
<template #vi>

Chìa khóa để phân biệt quy trình nào cần được làm tường minh và quy trình nào nên được ẩn đi rất đơn giản: Đây có phải là điều mà các chuyên gia domain nói đến không, hay nó chỉ là một phần trong cơ chế của chương trình máy tính?

</template>
</Parallel>

<Parallel>
<template #en>

Constraints and processes are two broad categories of model concepts that don't come leaping to mind when programming in an objectoriented language, yet they can really sharpen up a design once we start thinking about them as model elements.

</template>
<template #vi>

Ràng buộc và quy trình là hai danh mục rộng của các khái niệm model không xuất hiện ngay trong đầu khi lập trình bằng ngôn ngữ hướng đối tượng, nhưng chúng có thể thực sự mài sắc một thiết kế khi chúng ta bắt đầu nghĩ về chúng như là các phần tử của model.

</template>
</Parallel>

<Parallel>
<template #en>

Some useful categories of concepts are much narrower. I'll round out this chapter with one much more specific, yet quite common. SPECIFICATION provides a concise way of expressing certain kinds of rules, extricating them from conditional logic and making them explicit in the model.

</template>
<template #vi>

Một số danh mục khái niệm hữu ích hơn nhiều thì hẹp hơn. Tôi sẽ hoàn chỉnh chương này bằng một danh mục cụ thể hơn nhiều nhưng khá phổ biến. SPECIFICATION cung cấp một cách súc tích để biểu đạt một số loại quy tắc nhất định, tách chúng ra khỏi logic điều kiện và làm cho chúng tường minh trong model.

</template>
</Parallel>

<Parallel>
<template #en>

I developed SPECIFICATION in collaboration with Martin Fowler (Evans and Fowler 1997). The simplicity of the concept belies the subtlety in application and implementation, so there is a lot of detail in this section. There will be even more discussion in Chapter 10, where the pattern is extended. After reading the initial explanation of the pattern that follows, you may want to skim the "Applying and Implementing SPECIFICATIONS" section, until you are actually attempting to apply the pattern.

</template>
<template #vi>

Tôi đã phát triển SPECIFICATION cùng với Martin Fowler (Evans and Fowler 1997). Sự đơn giản của khái niệm này che giấu sự tinh tế trong việc áp dụng và cài đặt, do đó có rất nhiều chi tiết trong phần này. Sẽ còn nhiều thảo luận hơn trong Chương 10, nơi pattern được mở rộng. Sau khi đọc giải thích ban đầu về pattern sau đây, bạn có thể muốn đọc lướt phần "Áp dụng và cài đặt SPECIFICATION" cho đến khi bạn thực sự cố gắng áp dụng pattern đó.

</template>
</Parallel>

