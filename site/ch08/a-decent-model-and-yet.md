---
title: "A Decent Model, and Yet . . ."
description: "Một mô hình khá tốt, nhưng…"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Chương 8: Bước đột phá</span><span class=\"nav-en\">Chapter 8: Breakthrough</span></span>"
  link: "/ch08/chapter-intro"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Bước đột phá</span><span class=\"nav-en\">The Breakthrough</span></span>"
  link: "/ch08/the-breakthrough"
---

<BiHeading anchor="a-decent-model-and-yet" en="A Decent Model, and Yet . . ." vi="Một mô hình khá tốt, nhưng…" />

<Parallel>
<template #en>

We were feeling pretty good. Four months before, we had been in deep trouble with a completely unworkable, inherited code base, which we had since wrestled into a coherent MODEL-DRIVEN DESIGN.

</template>
<template #vi>

Chúng tôi cảm thấy khá tốt. Bốn tháng trước, chúng tôi đã gặp rắc rối nghiêm trọng với một cơ sở code thừa kế hoàn toàn không thể vận hành được, và từ đó chúng tôi đã vật lộn để biến nó thành một MODEL-DRIVEN DESIGN mạch lạc.

</template>
</Parallel>

<Parallel>
<template #en>

The model reflected in <FigRef figs="8.1">Figure 8.1</FigRef> makes the common case very simple. The Loan Investment is a derived object that represents a particular investor's contribution to the Loan, proportional to its share in the Facility.

</template>
<template #vi>

Model được phản ánh trong <FigRef figs="8.1">Hình 8.1</FigRef> làm cho trường hợp phổ biến rất đơn giản. Loan Investment là một đối tượng dẫn xuất biểu diễn khoản đóng góp của một nhà đầu tư cụ thể vào Loan, tỷ lệ thuận với phần của họ trong Facility.

</template>
</Parallel>

<Parallel>
<template #en>

But there were some disconcerting signs. We kept stumbling over unexpected requirements that complicated the design. A major example was the creeping understanding that the shares in a Facility were only a guideline to participation in any particular loan drawdown. When the borrower requests its money, the leader of the syndicate calls all members for their shares.

</template>
<template #vi>

Nhưng có một số dấu hiệu đáng lo ngại. Chúng tôi liên tục vấp phải các yêu cầu không mong đợi làm phức tạp thiết kế. Một ví dụ điển hình là sự hiểu biết dần dần rằng phần sở hữu trong Facility chỉ là hướng dẫn để tham gia vào bất kỳ lần rút vốn vay cụ thể nào. Khi người vay yêu cầu tiền, người dẫn đầu tập đoàn kêu gọi tất cả các thành viên đóng góp phần của họ.

</template>
</Parallel>

<figure id="fig-8-2" data-figs="8.2">
  <img src="/figs/ch08/fig-8-2.png" alt="Fig. 8.2" />
  <figcaption><strong>Fig. 8.2</strong> <br><strong>Hình 8.2</strong> </figcaption>
</figure>

<Parallel>
<template #en>

When called, the investors usually cough up their share, but often they negotiate with other members of the syndicate and invest less (or more). We had accommodated this by adding Loan Adjustments to the model.

</template>
<template #vi>

Khi được kêu gọi, các nhà đầu tư thường đóng góp phần của họ, nhưng thường họ đàm phán với các thành viên khác của tập đoàn và đầu tư ít hơn (hoặc nhiều hơn). Chúng tôi đã điều chỉnh điều này bằng cách thêm Loan Adjustment vào model.

</template>
</Parallel>

<figure id="fig-8-1" data-figs="8.1">
  <img src="/figs/ch08/fig-8-1.png" alt="Fig. 8.1" />
  <figcaption><strong>Fig. 8.1</strong> A model that assumes lender shares are fixed<br><strong>Hình 8.1</strong> Một model giả định rằng phần sở hữu của người cho vay là cố định</figcaption>
</figure>

<Parallel>
<template #en>

Refinements of this kind allowed us to keep up as the rules of various transactions became clearer. But complexity was increasing, and we did not seem to be converging quickly onto really solid functionality.

</template>
<template #vi>

Các tinh chỉnh như vậy giúp chúng tôi theo kịp khi các quy tắc của các giao dịch khác nhau trở nên rõ ràng hơn. Nhưng độ phức tạp đang tăng lên, và chúng tôi dường như không hội tụ nhanh chóng về chức năng thực sự vững chắc.

</template>
</Parallel>

<Parallel>
<template #en>

Even more troubling were subtle rounding inconsistencies that we had not been able to squash with increasingly complex algorithms. True, in a \$100 million (MM) deal, no one cares about where the extra pennies go, but bankers don't trust software that cannot A model incrementally changed to solve problems. Loan Adjustments track departures from the share a lender originally agreed to in the Facility.

</template>
<template #vi>

Thậm chí đáng lo ngại hơn là những mâu thuẫn làm tròn tinh tế mà chúng tôi không thể loại bỏ với các thuật toán ngày càng phức tạp. Thật vậy, trong một giao dịch 100 triệu đô la (MM), không ai quan tâm đến việc những đồng xu thừa đi đâu, nhưng các ngân hàng viên không tin tưởng phần mềm không thể. Model được thay đổi dần để giải quyết vấn đề. Loan Adjustment theo dõi sự khác biệt so với phần mà người cho vay ban đầu đồng ý trong Facility.

</template>
</Parallel>

<Parallel>
<template #en>

Figure 8.3 A drawdown distributed based on Facility shares

</template>
<template #vi>

Hình 8.3 Một lần rút vốn được phân phối dựa trên phần sở hữu Facility

</template>
</Parallel>

<Parallel>
<template #en>

Figure 8.4 Lender B opts out of a second drawdown.

</template>
<template #vi>

Hình 8.4 Người cho vay B từ chối tham gia lần rút vốn thứ hai.

</template>
</Parallel>

<Parallel>
<template #en>

meticulously account for those pennies. We began to suspect that our difficulties were symptomatic of a basic design problem.

</template>
<template #vi>

hạch toán tỉ mỉ những đồng xu đó. Chúng tôi bắt đầu nghi ngờ rằng những khó khăn của mình là triệu chứng của một vấn đề thiết kế căn bản.

</template>
</Parallel>
