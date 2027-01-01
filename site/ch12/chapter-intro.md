---
title: "Chapter 12: Relating Design Patterns to the Model"
description: "Chương 12: Liên kết design pattern với mô hình"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Analysis Pattern là tri thức để tận dụng</span><span class=\"nav-en\">Analysis Patterns Are Knowledge to Draw On</span></span>"
  link: "/ch11/analysis-patterns-are-knowledge-to-draw-on"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Strategy (a.k.a. Policy)</span><span class=\"nav-en\">STRATEGY (A.K.A. POLICY)</span></span>"
  link: "/ch12/strategy-a-k-a-policy"
---

<BiHeading :level="1" anchor="ch12-title" en="Chapter 12: Relating Design Patterns to the Model" vi="Chương 12: Liên kết design pattern với mô hình" />

<Parallel>
<template #en>

The patterns explored in this book so far are intended specifically for solving problems in a domain model in the context of a MODEL-DRIVEN DESIGN. Actually, though, most of the patterns published to date are more technical in focus. What is the difference between a design pattern and a domain pattern? For starters, the authors of the seminal book, Design Patterns, had this to say:

</template>
<template #vi>

Các pattern đã được khám phá trong sách này đến giờ được dành riêng cho việc giải quyết vấn đề trong một domain model, trong bối cảnh của MODEL-DRIVEN DESIGN. Tuy vậy, phần lớn pattern từng được công bố đến nay thiên về kỹ thuật hơn. Khác biệt giữa một design pattern và một domain pattern là gì? Khởi đầu bằng chính lời của các tác giả cuốn sách nền tảng Design Patterns:

</template>
</Parallel>

<Parallel>
<template #en>

Point of view affects one's interpretation of what is and isn't a pattern. One person's pattern can be another person's primitive building block. For this book we have concentrated on patterns at a certain level of abstraction. Design patterns are not about designs such as linked lists and hash tables that can be encoded in classes and reused as is. Nor are they complex, domain-specific designs for an entire application or subsystem. The design patterns in this book are descriptions of communicating objects and classes that are customized to solve a general design problem in a particular context. [Gamma et al. 1995, p. 3]

</template>
<template #vi>

Góc nhìn ảnh hưởng tới cách mỗi người diễn giải cái gì là và không là pattern. Pattern của người này có thể chỉ là khối xây dựng nguyên thủy của người khác. Trong cuốn sách này, chúng tôi tập trung vào các pattern ở một mức trừu tượng nhất định. Design pattern không phải là những thiết kế như danh sách liên kết hay bảng băm có thể mã hóa trong các class rồi tái sử dụng nguyên trạng. Chúng cũng không phải là những thiết kế phức tạp, chuyên biệt cho một ứng dụng hay subsystem trọn vẹn. Các design pattern trong cuốn sách là những mô tả về các object và class giao tiếp với nhau, được tùy biến để giải một bài toán thiết kế tổng quát trong một ngữ cảnh cụ thể. [Gamma và cộng sự 1995, tr. 3]

</template>
</Parallel>

<Parallel>
<template #en>

Some, not all, of the patterns in Design Patterns can be used as domain patterns. Doing so requires a shift in emphasis. Design Patterns presents a catalog of design elements that have solved problems commonly encountered in a variety of contexts. The motivations of these patterns and the patterns themselves are presented in purely technical terms. But a subset of these elements can be applied in the broader context of domain modeling and design, because they correspond to general concepts that emerge in many domains.

</template>
<template #vi>

Một số (không phải tất cả) pattern trong Design Patterns có thể được dùng làm domain pattern. Làm vậy đòi hỏi dịch trọng tâm. Design Patterns trình bày một danh mục các yếu tố thiết kế đã giải các vấn đề thường gặp trong nhiều ngữ cảnh. Động cơ của các pattern này và bản thân chúng được trình bày thuần túy bằng thuật ngữ kỹ thuật. Nhưng một tập con của các yếu tố đó có thể áp dụng trong ngữ cảnh rộng hơn của việc mô hình hóa và thiết kế domain, vì chúng tương ứng với các khái niệm tổng quát nổi lên ở nhiều domain.

</template>
</Parallel>

<Parallel>
<template #en>

In addition to those in Design Patterns, there have been many other technical design patterns presented over the years. Some of them correspond to deep concepts that emerge in domains. It would be nice to draw on this work. To make use of such patterns in domain-driven design, we have to look at the patterns on two levels simultaneously. On one level, they are technical design patterns in the code. On the other level, they are conceptual patterns in the model.

</template>
<template #vi>

Ngoài những pattern trong Design Patterns, nhiều technical design pattern khác đã được trình bày qua các năm. Một số trong đó tương ứng với các khái niệm sâu nổi lên trong domain. Sẽ là điều hay nếu khai thác được khối công trình ấy. Để dùng những pattern đó trong domain-driven design, ta phải nhìn pattern trên hai tầng cùng lúc. Ở một tầng, chúng là các design pattern kỹ thuật trong code. Ở tầng kia, chúng là các pattern khái niệm trong model.

</template>
</Parallel>

<Parallel>
<template #en>

A sample of specific patterns from Design Patterns will show how a pattern conceived as a design pattern can be applied in the domain model, and it will clarify the distinction between a technical design pattern and a domain pattern. COMPOSITE and STRATEGY demonstrate how some of the classic design patterns can be applied to domain problems by thinking about them in a different way . . . .

</template>
<template #vi>

Một vài pattern cụ thể lấy từ Design Patterns sẽ cho thấy một pattern vốn được nghĩ như design pattern có thể áp dụng vào domain model thế nào, đồng thời làm sáng tỏ ranh giới giữa technical design pattern và domain pattern. COMPOSITE và STRATEGY minh họa cách một vài design pattern cổ điển có thể áp cho bài toán domain bằng cách suy nghĩ về chúng theo một cách khác...

</template>
</Parallel>

