---
title: "A Deeper Model"
description: "Một mô hình sâu hơn"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Bước đột phá</span><span class=\"nav-en\">The Breakthrough</span></span>"
  link: "/ch08/the-breakthrough"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Một quyết định đầy cân nhắc</span><span class=\"nav-en\">A Sobering Decision</span></span>"
  link: "/ch08/a-sobering-decision"
---

<BiHeading anchor="a-deeper-model" en="A Deeper Model" vi="Một mô hình sâu hơn" />

<Parallel>
<template #en>

We had two deep insights. First was the realization that our "Investments" and "Loan Investments" were just two special cases of a general and fundamental concept: shares. Shares of a facility, shares of a loan, shares of a payment distribution. Shares, shares everywhere. Shares of any divisible value.

</template>
<template #vi>

Chúng tôi có hai nhận thức sâu sắc. Thứ nhất là sự nhận ra rằng "Investment" và "Loan Investment" của chúng tôi chỉ là hai trường hợp đặc biệt của một khái niệm chung và nền tảng: share (phần sở hữu). Phần sở hữu của Facility, phần sở hữu của Loan, phần sở hữu trong phân phối thanh toán. Share, share ở khắp nơi. Share của bất kỳ giá trị nào có thể chia được.

</template>
</Parallel>

<Parallel>
<template #en>

A few tumultuous days later I had sketched a model of shares, drawing on the language used in the discussions with experts and the scenarios we had explored together.

</template>
<template #vi>

Vài ngày sôi động sau đó, tôi đã phác thảo một model về share, dựa trên ngôn ngữ được sử dụng trong các cuộc thảo luận với các chuyên gia và các kịch bản chúng tôi đã cùng khám phá.

</template>
</Parallel>

<figure id="fig-8-8" data-figs="8.8">
  <img src="/figs/ch08/fig-8-8.png" alt="Fig. 8.8" />
  <figcaption><strong>Fig. 8.8</strong> The Loan model using Share Pie<br><strong>Hình 8.8</strong> Model Loan dùng Share Pie</figcaption>
</figure>

<Parallel>
<template #en>

I also sketched a new loan model to go with it.

</template>
<template #vi>

Tôi cũng phác thảo một model loan mới để đi kèm với nó.

</template>
</Parallel>

<img class="fig-inline" src="/figs/ch08/misc-032.png" alt="illustration" />

<Parallel>
<template #en>

There were no longer specialized objects for the shares of a Facility or a Loan. They both were broken down into the more intuitive "Share Pie." This generalization allowed the introduction of "shares math," vastly simplifying the calculation of shares in any transaction, and making those calculations more expressive, concise, and easily combined.

</template>
<template #vi>

Không còn các đối tượng chuyên biệt cho phần sở hữu của Facility hay Loan nữa. Cả hai đều được phân rã thành "Share Pie" trực quan hơn. Sự khái quát hóa này cho phép đưa vào "shares math," giúp đơn giản hóa đáng kể việc tính toán phần sở hữu trong mọi giao dịch, đồng thời làm cho các phép tính đó có tính biểu đạt cao hơn, súc tích hơn và dễ kết hợp hơn.

</template>
</Parallel>

<Parallel>
<template #en>

But most of all, problems went away because the new model removed an inappropriate constraint. It freed the Loan's Shares to depart from the proportions of the Facility's Shares, while keeping in place the valid constraints on totals, fee distributions, and so on. The Share Pie of the Loan could be adjusted directly, so the Loan Adjustment was no longer needed, and a large amount of special-case logic was eliminated.

</template>
<template #vi>

Nhưng quan trọng hơn hết, các vấn đề biến mất vì model mới đã loại bỏ một ràng buộc không phù hợp. Nó giải phóng phần sở hữu của Loan khỏi sự bó buộc theo tỷ lệ phần sở hữu của Facility, trong khi vẫn giữ nguyên các ràng buộc hợp lệ về tổng, phân phối phí, v.v. Share Pie của Loan có thể điều chỉnh trực tiếp, do đó Loan Adjustment không còn cần thiết nữa, và một lượng lớn logic xử lý trường hợp đặc biệt đã bị loại bỏ.

</template>
</Parallel>

<Parallel>
<template #en>

The Loan Investment had disappeared, and at this point we realized that "loan investment" was not a banking term. In fact, the business experts had told us a number of times that they didn't understand it. They had deferred to our software knowledge and assumed it was useful to the technical design. Actually, we had created it based on our incomplete understanding of the domain.

</template>
<template #vi>

Loan Investment đã biến mất, và lúc này chúng tôi nhận ra rằng "loan investment" không phải là một thuật ngữ ngân hàng. Thực ra, các chuyên gia nghiệp vụ đã nhiều lần nói rằng họ không hiểu khái niệm đó. Họ đã nhường bộ cho kiến thức phần mềm của chúng tôi và cho rằng nó hữu ích cho thiết kế kỹ thuật. Thực ra, chúng tôi đã tạo ra nó dựa trên sự hiểu biết chưa đầy đủ của mình về domain.

</template>
</Parallel>

<Parallel>
<template #en>

Suddenly, on the basis of this new way of looking at the domain, we could run through every scenario we had ever encountered relatively effortlessly, much more simply than ever before. And our model diagrams made perfect sense to the business experts, who had often indicated that the diagrams were "too technical" for them. Even just sketching on a whiteboard, we could see that our most persistent rounding problems would be pulled out by the roots, allowing us to scrap some of the complicated rounding code.

</template>
<template #vi>

Đột nhiên, dựa trên cách nhìn mới về domain này, chúng tôi có thể duyệt qua mọi kịch bản từng gặp một cách tương đối dễ dàng, đơn giản hơn nhiều so với trước đây. Và các sơ đồ model của chúng tôi hoàn toàn có ý nghĩa với các chuyên gia nghiệp vụ, những người thường cho rằng các sơ đồ "quá kỹ thuật" đối với họ. Chỉ cần phác thảo trên bảng trắng, chúng tôi đã có thể thấy rằng các vấn đề làm tròn dai dẳng nhất của chúng tôi sẽ được xử lý tận gốc, cho phép loại bỏ một số đoạn code xử lý làm tròn phức tạp.

</template>
</Parallel>

<Parallel>
<template #en>

Our new model worked well. Really, really well.

</template>
<template #vi>

Model mới của chúng tôi hoạt động tốt. Thực sự, thực sự tốt.

</template>
</Parallel>

<Parallel>
<template #en>

And we all felt sick!

</template>
<template #vi>

Và tất cả chúng tôi đều cảm thấy buồn nôn!

</template>
</Parallel>

