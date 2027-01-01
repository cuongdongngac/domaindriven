---
title: "The Breakthrough"
description: "Bước đột phá"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Một mô hình khá tốt, nhưng…</span><span class=\"nav-en\">A Decent Model, and Yet . . .</span></span>"
  link: "/ch08/a-decent-model-and-yet"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Một mô hình sâu hơn</span><span class=\"nav-en\">A Deeper Model</span></span>"
  link: "/ch08/a-deeper-model"
---

<BiHeading anchor="the-breakthrough" en="The Breakthrough" vi="Bước đột phá" />

<Parallel>
<template #en>

Suddenly one week it dawned on us what was wrong. Our model tied together the Facility and Loan shares in a way that was not appropriate to the business. This revelation had wide repercussions. With the business experts nodding, enthusiastically helping-and, I dare say, wondering what took us so long-we hashed out a new model on a whiteboard. Although the details hadn't jelled yet, we knew the crucial feature of the new model: shares of the Loan and those of the Facility could change independently of each other. With that insight, we walked through numerous scenarios using a visualization of the new model that looked something like this:

</template>
<template #vi>

Bất ngờ vào một tuần nọ, chúng tôi vỡ lẽ ra điều gì đang sai. Model của chúng tôi đã gắn kết phần sở hữu Facility và Loan theo một cách không phù hợp với nghiệp vụ. Nhận thức này có tác động sâu rộng. Với sự gật đầu hào hứng của các chuyên gia nghiệp vụ — và tôi dám nói rằng họ còn tự hỏi tại sao chúng tôi mất lâu vậy — chúng tôi cùng nhau phác thảo một model mới trên bảng trắng. Dù các chi tiết vẫn chưa rõ ràng, chúng tôi đã biết tính năng then chốt của model mới: phần sở hữu của Loan và của Facility có thể thay đổi độc lập với nhau. Với nhận thức đó, chúng tôi đi qua nhiều kịch bản sử dụng hình ảnh trực quan của model mới trông đại khái như sau:

</template>
</Parallel>

<img class="fig-inline" src="/figs/ch08/misc-031.png" alt="illustration" />

<Parallel>
<template #en>

This diagram says that the borrower has chosen to draw an initial \$50MM from the \$100MM committed under the Facility. The three lenders chip in their shares in exact proportion to the Facility shares, resulting in a \$50MM Loan divided among the lenders.

</template>
<template #vi>

Sơ đồ này cho thấy người vay đã chọn rút 50 triệu đô la ban đầu từ 100 triệu đô la cam kết trong Facility. Ba người cho vay đóng góp phần sở hữu của họ theo đúng tỷ lệ phần sở hữu Facility, kết quả là Loan 50 triệu đô la được chia cho các người cho vay.

</template>
</Parallel>

<figure id="fig-8-5" data-figs="8.5">
  <img src="/figs/ch08/fig-8-5.png" alt="Fig. 8.5" />
  <figcaption><strong>Fig. 8.5</strong> Principal payments are always distributed proportional to shares in the outstanding Loan.<br><strong>Hình 8.5</strong> Các khoản trả gốc luôn được phân bổ theo tỉ lệ phần trong khoản Loan còn outstanding.</figcaption>
</figure>

<Parallel>
<template #en>

Then, in Figure 8.4, the borrower draws an additional \$30MM, bringing his outstanding Loan to \$80MM, still under the \$100MM limit of the Facility. This time, Company B chooses not to participate, letting Company A take an extra share. The shares of the drawdown reflect these investment choices. When the drawdown amounts are added to the Loan, the shares of the Loan are no longer proportional to the shares of the Facility. This is common.

</template>
<template #vi>

Tiếp theo, trong Hình 8.4, người vay rút thêm 30 triệu đô la, đưa tổng Loan đang vay lên 80 triệu đô la, vẫn trong giới hạn 100 triệu đô la của Facility. Lần này, Công ty B chọn không tham gia, để Công ty A nhận thêm phần. Phần sở hữu của lần rút vốn phản ánh các lựa chọn đầu tư này. Khi các khoản rút vốn được cộng vào Loan, phần sở hữu của Loan không còn tỷ lệ thuận với phần sở hữu của Facility nữa. Điều này rất phổ biến.

</template>
</Parallel>

<figure id="fig-8-6" data-figs="8.6">
  <img src="/figs/ch08/fig-8-6.png" alt="Fig. 8.6" />
  <figcaption><strong>Fig. 8.6</strong> Fee payments are always distributed proportionally to shares in the Facility.<br><strong>Hình 8.6</strong> Các khoản phí luôn được phân bổ theo tỉ lệ phần trong Facility.</figcaption>
</figure>

<Parallel>
<template #en>

When the borrower pays down the Loan, the money is divided among the lenders according to the shares of the Loan, not the Facility. Likewise, interest payments will be divided according to the Loan shares.

</template>
<template #vi>

Khi người vay trả bớt Loan, số tiền được chia cho các người cho vay theo phần sở hữu của Loan, không phải Facility. Tương tự, các khoản thanh toán lãi cũng sẽ được chia theo phần sở hữu Loan.

</template>
</Parallel>

<figure id="fig-8-7" data-figs="8.7">
  <img src="/figs/ch08/fig-8-7.png" alt="Fig. 8.7" />
  <figcaption><strong>Fig. 8.7</strong> An abstract model of shares<br><strong>Hình 8.7</strong> Một model trừu tượng về các phần (share)</figcaption>
</figure>

<Parallel>
<template #en>

On the other hand, when the borrower pays a fee for the privilege of having the Facility available, this money is divided according to the Facility shares, regardless of who actually has lent money. The Loan is unchanged by fee payments. There are even scenarios in which lenders trade shares of fees separately from their shares of interest, and so on.

</template>
<template #vi>

Mặt khác, khi người vay trả phí cho quyền có Facility sẵn sàng, số tiền này được chia theo phần sở hữu Facility, bất kể ai thực sự đã cho vay tiền. Loan không thay đổi khi thanh toán phí. Thậm chí còn có các kịch bản trong đó người cho vay giao dịch phần sở hữu phí riêng biệt với phần sở hữu lãi, v.v.

</template>
</Parallel>

