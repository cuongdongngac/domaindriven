---
title: "Why Not FLYWEIGHT?"
description: "Vì sao không dùng Flyweight?"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Composite</span><span class=\"nav-en\">COMPOSITE</span></span>"
  link: "/ch12/composite"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Chương 13: Tái cấu trúc hướng tới hiểu biết sâu hơn</span><span class=\"nav-en\">Chapter 13: Refactoring Toward Deeper Insight</span></span>"
  link: "/ch13/chapter-intro"
---

<BiHeading anchor="why-not-flyweight" en="Why Not FLYWEIGHT?" vi="Vì sao không dùng Flyweight?" />

<Parallel>
<template #en>

Because I referred to the FLYWEIGHT pattern earlier (in Chapter 5), you might have assumed that it is an example of a pattern to be applied to domain models. In fact, FLYWEIGHT is a good example of a design pattern that has no correspondence to the domain model.

</template>
<template #vi>

Vì tôi đã nhắc tới pattern FLYWEIGHT trước đó (ở Chương 5), có thể bạn đã ngầm coi nó là ví dụ của một pattern áp dụng vào domain model. Thực tế, FLYWEIGHT là ví dụ điển hình của design pattern không có tương ứng nào với domain model.

</template>
</Parallel>

<Parallel>
<template #en>

When a limited set of VALUE OBJECTS is used many times (as in the example of electrical outlets in a house plan), it may make sense to implement them as FLYWEIGHTS. This is an implementation option available for VALUE OBJECTS and not for ENTITIES. Contrast this with COMPOSITE, in which conceptual objects are composed of other conceptual objects. In that case, the pattern applies to both model and implementation, which is an essential trait of a domain pattern.

</template>
<template #vi>

Khi một tập hữu hạn các VALUE OBJECT được dùng nhiều lần (như ví dụ các ổ điện trong bản vẽ nhà), có thể hợp lý nếu cài đặt chúng thành các FLYWEIGHT. Đó là một lựa chọn cài đặt dành cho VALUE OBJECT chứ không dành cho ENTITY. Đối chiếu với COMPOSITE, nơi các object khái niệm được ghép từ các object khái niệm khác. Trong trường hợp đó, pattern áp cho cả model lẫn cài đặt — một đặc tính cốt lõi của domain pattern.

</template>
</Parallel>

<Parallel>
<template #en>

I'm not going to try to compile a list of the design patterns that can be used as domain patterns. Although I can't think of an example of using an interpreter as a domain pattern, I'm not prepared to say that there is no conception of any domain that would fit. The only requirement is that the pattern should say something about the conceptual domain, not just be a technical solution to a technical problem.

</template>
<template #vi>

Tôi không định biên soạn danh sách các design pattern có thể dùng làm domain pattern. Dù tôi không nghĩ ra ví dụ nào dùng Interpreter làm domain pattern, tôi cũng chưa sẵn sàng khẳng định không tồn tại quan niệm nào về một domain sẽ khớp với nó. Yêu cầu duy nhất là pattern phải nói lên điều gì đó về domain khái niệm, chứ không chỉ là một giải pháp kỹ thuật cho một vấn đề kỹ thuật.

</template>
</Parallel>

