---
title: "MODULES in the Shipping Model"
description: "Module trong mô hình vận tải"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Tạm dừng để tái cấu trúc: phương án thiết kế Aggregate khác</span><span class=\"nav-en\">Pause for Refactoring: An Alternative Design of the Cargo AGGREGATE</span></span>"
  link: "/ch07/pause-for-refactoring-an-alternative-design-of-the-cargo-aggregate"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Giới thiệu tính năng mới: kiểm tra phân bổ</span><span class=\"nav-en\">Introducing a New Feature: Allocation Checking</span></span>"
  link: "/ch07/introducing-a-new-feature-allocation-checking"
---

<BiHeading anchor="modules-in-the-shipping-model" en="MODULES in the Shipping Model" vi="Module trong mô hình vận tải" />

<Parallel>
<template #en>

So far we've been looking at so few objects that modularity is not an issue. Now let's look at a little bigger part of a shipping model (though still simplified, of course) to see its organization into MODULES that will affect the model.

</template>
<template #vi>

Cho đến nay chúng ta chỉ làm việc với rất ít đối tượng nên tính module hóa chưa thành vấn đề. Giờ hãy nhìn vào một phần lớn hơn một chút của model vận tải (dĩ nhiên vẫn được đơn giản hóa) để thấy cách tổ chức thành các module (MODULE) ảnh hưởng đến model như thế nào.

</template>
</Parallel>

<Parallel>
<template #en>

<FigRef figs="7.7">Figure 7.7</FigRef> shows a model neatly partitioned by a hypothetical enthusiastic reader of this book. This diagram is a variation on the infrastructure-driven packaging problem raised in Chapter 5. In this case, the objects have been grouped according to the pattern each follows. The result is that objects that conceptually have little relationship (low cohesion) are crammed together, and associations run willy-nilly between all the MODULES (high coupling). The packages tell a story, but it is not the story of shipping; it is the story of what the developer was reading at the time.

</template>
<template #vi>

<FigRef figs="7.7">Hình 7.7</FigRef> cho thấy một model được phân chia gọn gàng bởi một độc giả nhiệt tình giả định của cuốn sách này. Sơ đồ này là một biến thể của vấn đề đóng gói theo cơ sở hạ tầng được nêu trong Chương 5. Trong trường hợp này, các đối tượng được nhóm lại theo pattern mà mỗi đối tượng tuân theo. Kết quả là các đối tượng về mặt khái niệm không có nhiều liên hệ (độ kết dính thấp) bị nhồi nhét cùng nhau, và các quan hệ kết hợp chạy lung tung giữa tất cả các MODULE (khớp nối cao). Các package kể một câu chuyện, nhưng đó không phải là câu chuyện về vận tải; đó là câu chuyện về những gì lập trình viên đang đọc vào thời điểm đó.

</template>
</Parallel>

<Parallel>
<template #en>

<FigRef figs="7.7">Figure 7.7</FigRef> These MODULES do not convey domain knowledge.

</template>
<template #vi>

<FigRef figs="7.7">Hình 7.7</FigRef> Các MODULE này không truyền đạt tri thức domain.

</template>
</Parallel>

<figure id="fig-7-7" data-figs="7.7">
  <img src="/figs/ch07/fig-7-7.png" alt="Fig. 7.7" />
  <figcaption><strong>Fig. 7.7</strong> These MODULES do not convey domain knowledge.<br><strong>Hình 7.7</strong> Các MODULE này không truyền đạt tri thức domain.</figcaption>
</figure>

<Parallel>
<template #en>

Partitioning by pattern may seem like an obvious error, but it is not really any less sensible than separating persistent objects from transient ones or any other methodical scheme that is not grounded in the meaning of the objects.

</template>
<template #vi>

Phân chia theo pattern có vẻ như là một lỗi hiển nhiên, nhưng thực ra nó không kém hợp lý hơn so với việc tách các đối tượng bền vững khỏi các đối tượng tạm thời hay bất kỳ phương án có hệ thống nào khác không dựa trên ý nghĩa của các đối tượng.

</template>
</Parallel>

<Parallel>
<template #en>

Instead, we should be looking for the cohesive concepts and focusing on what we want to communicate to others on the project. As with smaller scale modeling decisions, there are many ways to do it. Figure 7.8 shows a straightforward one.

</template>
<template #vi>

Thay vào đó, chúng ta nên tìm kiếm các khái niệm có độ kết dính cao và tập trung vào những gì muốn truyền đạt cho người khác trong dự án. Như với các quyết định mô hình hóa ở quy mô nhỏ hơn, có nhiều cách để làm điều này. Hình 7.8 cho thấy một cách đơn giản.

</template>
</Parallel>

<figure id="fig-7-7-b" data-figs="7.7B">
  <img src="/figs/ch07/fig-7-7-b.png" alt="Fig. 7.7" />
  <figcaption><strong>Fig. 7.7</strong> shows a model neatly partitioned by a hypothetical enthusiastic reader of this book. This diagram is a variation on the infrastructure-driven packaging problem raised in Chapter 5. In this case, the objects have been grouped according to the pattern each follows. The result is that objects that conceptually have little relationship (low cohesion) are crammed together, and associations run willy-nilly between all the MODULES (high coupling). The packages tell a story, but it is not the story of shipping; it is the story of what the developer was reading at the time.<br><strong>Hình 7.7</strong> Cho thấy một model được phân chia gọn gàng bởi một độc giả giả định của cuốn sách này. Sơ đồ là biến thể của vấn đề đóng gói theo cơ sở hạ tầng (Chương 5). Các đối tượng được nhóm theo pattern, dẫn đến kết dính thấp và khớp nối cao giữa các MODULE.</figcaption>
</figure>

<Parallel>
<template #en>

The MODULE names in Figure 7.8 contribute to the team's language. Our company does shipping for customers so that we can bill them. Our sales and marketing people deal with customers, and make agreements with them. The operations people do the shipping, getting the cargo to its specified destination. The back office takes care of billing, submitting invoices according to the pricing in the customer's agreement. That's one story I can tell with this set of MODULES.

</template>
<template #vi>

Tên các MODULE trong Hình 7.8 đóng góp vào ngôn ngữ của nhóm. Công ty của chúng ta thực hiện vận tải cho khách hàng để có thể lập hóa đơn cho họ. Bộ phận kinh doanh và marketing làm việc với khách hàng và ký các thỏa thuận với họ. Bộ phận vận hành thực hiện việc vận chuyển, đưa hàng hóa đến điểm đến đã chỉ định. Bộ phận kế toán lo việc thanh toán, gửi hóa đơn theo giá trong thỏa thuận của khách hàng. Đó là câu chuyện tôi có thể kể với bộ MODULE này.

</template>
</Parallel>

<Parallel>
<template #en>

This intuitive breakdown could be refined, certainly, in successive iterations, or even replaced entirely, but it is now aiding MODELDRIVEN DESIGN and contributing to the UBIQUITOUS LANGUAGE.

</template>
<template #vi>

Sự phân chia trực quan này chắc chắn có thể được tinh chỉnh trong các vòng lặp tiếp theo, hoặc thậm chí thay thế hoàn toàn, nhưng hiện tại nó đang hỗ trợ thiết kế hướng mô hình (MODEL-DRIVEN DESIGN) và đóng góp vào ngôn ngữ phổ quát (UBIQUITOUS LANGUAGE).

</template>
</Parallel>
