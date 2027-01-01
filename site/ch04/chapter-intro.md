---
title: "Chapter 4: Isolating the Domain"
description: "Chương 4: Cô lập tầng miền"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Người mô hình hóa trực tiếp (hands-on modelers)</span><span class=\"nav-en\">HANDS-ON MODELERS</span></span>"
  link: "/ch03/hands-on-modelers"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Kiến trúc phân lớp (layered architecture)</span><span class=\"nav-en\">LAYERED ARCHITECTURE</span></span>"
  link: "/ch04/layered-architecture"
---

<BiHeading :level="1" anchor="ch04-title" en="Chapter 4: Isolating the Domain" vi="Chương 4: Cô lập tầng miền" />

<Parallel>
<template #en>

The part of the software that specifically solves problems from the domain usually constitutes only a small portion of the entire software system, although its importance is disproportionate to its size. To apply our best thinking, we need to be able to look at the elements of our model and see them as a system. We must not be forced to pick them out of a much larger mix of objects, like trying to identify constellations in the night sky. We need to decouple the domain objects from other functions of the system, so we can avoid confusing the domain concepts with other concepts related only to software technology or losing sight of the domain altogether in the mass of the system.

</template>
<template #vi>

Phần phần mềm chuyên giải quyết các vấn đề của miền thường chỉ chiếm một phần nhỏ trong toàn bộ hệ thống phần mềm, dù tầm quan trọng của nó không tương xứng với kích thước. Để vận dụng tư duy tốt nhất của mình, chúng ta cần có khả năng nhìn vào các phần tử của mô hình và thấy chúng như một hệ thống. Chúng ta không thể để bị buộc phải lọc chúng ra từ một mớ đối tượng hỗn độn lớn hơn nhiều, giống như cố nhận ra các chòm sao trên bầu trời đêm. Chúng ta cần tách các đối tượng miền khỏi các chức năng khác của hệ thống, để tránh nhầm lẫn các khái niệm miền với các khái niệm chỉ liên quan đến công nghệ phần mềm, hoặc để mất hoàn toàn tầm nhìn về miền trong đống hỗn độn của cả hệ thống.

</template>
</Parallel>

<Parallel>
<template #en>

Sophisticated techniques for this isolation have emerged. This is well-trodden ground, but it is so critical to the successful application of domain-modeling principles that it must be reviewed briefly, from a domain-driven point of view . . . .

</template>
<template #vi>

Những kỹ thuật tinh vi để thực hiện việc cô lập này đã xuất hiện. Đây là mảnh đất đã được khai phá kỹ, nhưng nó quan trọng đến mức không thể bỏ qua khi nói đến việc áp dụng thành công các nguyên tắc mô hình hóa miền, nên chúng ta phải xem xét sơ lược từ góc độ hướng miền….

</template>
</Parallel>
