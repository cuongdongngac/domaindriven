---
title: "A Sobering Decision"
description: "Một quyết định đầy cân nhắc"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Một mô hình sâu hơn</span><span class=\"nav-en\">A Deeper Model</span></span>"
  link: "/ch08/a-deeper-model"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Kết quả đáng giá</span><span class=\"nav-en\">The Payoff</span></span>"
  link: "/ch08/the-payoff"
---

<BiHeading anchor="a-sobering-decision" en="A Sobering Decision" vi="Một quyết định đầy cân nhắc" />

<Parallel>
<template #en>

You might reasonably assume that we would have been elated at this point. We were not. We were under a severe deadline; the project was already dangerously behind schedule. Our dominant emotion was fear.

</template>
<template #vi>

Có lẽ bạn hợp lý khi cho rằng chúng tôi đã vô cùng phấn khích lúc đó. Nhưng không phải vậy. Chúng tôi đang chịu áp lực deadline khắc nghiệt; dự án đã trễ tiến độ đến mức nguy hiểm. Cảm xúc chủ đạo của chúng tôi là sợ hãi.

</template>
</Parallel>

<Parallel>
<template #en>

The gospel of refactoring is that you always go in small steps, always keeping everything working. But to refactor our code to this new model would require changing a lot of supporting code, and there would be few, if any, stable stopping points in between. We could see some small improvements we could make, but none that would take us closer to the new concept. We could see a sequence of small steps to get there, but parts of the application would be disabled along the way. And this was before the age when automated tests were widely used on such projects. We had none, so there was bound to be unforeseen breakage.

</template>
<template #vi>

Nguyên tắc vàng của tái cấu trúc là luôn đi từng bước nhỏ, luôn giữ cho mọi thứ hoạt động. Nhưng để tái cấu trúc code sang model mới này đòi hỏi phải thay đổi rất nhiều code hỗ trợ, và sẽ có rất ít điểm dừng ổn định ở giữa, nếu có. Chúng tôi có thể thấy một số cải tiến nhỏ có thể thực hiện, nhưng không có cái nào đưa chúng tôi đến gần khái niệm mới hơn. Chúng tôi có thể thấy một chuỗi bước nhỏ để đến đó, nhưng một phần của ứng dụng sẽ bị vô hiệu hóa trong quá trình đó. Và đây là thời điểm trước khi các bài kiểm thử tự động được sử dụng rộng rãi trong các dự án như vậy. Chúng tôi không có gì cả, nên chắc chắn sẽ xảy ra các lỗi không lường trước.

</template>
</Parallel>

<Parallel>
<template #en>

And it was going to take effort. We were already exhausted from months of pushing.

</template>
<template #vi>

Và nó sẽ đòi hỏi rất nhiều nỗ lực. Chúng tôi đã kiệt sức sau nhiều tháng gồng mình làm việc.

</template>
</Parallel>

<Parallel>
<template #en>

At this point, we had a meeting with our project manager that I will never forget. Our manager was an intelligent and bold man. He asked a series of questions:

</template>
<template #vi>

Lúc này, chúng tôi có một cuộc họp với quản lý dự án mà tôi sẽ không bao giờ quên. Người quản lý của chúng tôi là một người thông minh và dũng cảm. Ông ấy đặt ra một loạt câu hỏi:

</template>
</Parallel>

<Parallel>
<template #en>

- Q: How long would it take to get back to current functionality with the new design?
- A: About three weeks.
- Q: Could we solve the problems without it?
- A: Probably. But no way to be sure.
- Q: Would we be able to move forward in the next release if we didn't do it now?
- A: Forward movement would be slow without the change. And the change would be much harder once we had an installed base.
- Q: Did we think it was the right thing to do?
- A: We knew the political situation was unstable, so we'd cope if we had to. And we were tired. But, yes, it was a simpler solution that fit the business much better. In the long run it was lower risk.

</template>
<template #vi>

- H: Mất bao lâu để khôi phục lại chức năng hiện tại với thiết kế mới?
- Đ: Khoảng ba tuần.
- H: Chúng ta có thể giải quyết các vấn đề mà không cần làm điều đó không?
- Đ: Có thể. Nhưng không có cách nào chắc chắn.
- H: Chúng ta có thể tiến về phía trước trong lần phát hành tiếp theo nếu không làm ngay bây giờ không?
- Đ: Tiến độ sẽ chậm nếu không có sự thay đổi này. Và việc thay đổi sẽ khó khăn hơn nhiều khi đã có một cơ sở người dùng được cài đặt.
- H: Chúng ta có nghĩ đây là điều đúng đắn cần làm không?
- Đ: Chúng tôi biết tình hình chính trị không ổn định, nên sẽ xoay sở được nếu bắt buộc. Và chúng tôi đã mệt mỏi. Nhưng, đúng vậy, đó là một giải pháp đơn giản hơn, phù hợp hơn nhiều với nghiệp vụ. Về lâu dài, rủi ro thấp hơn.

</template>
</Parallel>

<Parallel>
<template #en>

He gave us the go-ahead and told us he would handle the heat. I've always had tremendous admiration for the courage and trust it took for him to make that decision.

</template>
<template #vi>

Ông ấy đã cho chúng tôi cái gật đầu và nói rằng ông sẽ xử lý các áp lực từ bên trên. Tôi luôn vô cùng ngưỡng mộ sự dũng cảm và niềm tin mà ông ấy đã thể hiện khi đưa ra quyết định đó.

</template>
</Parallel>

<Parallel>
<template #en>

We busted our butts and got it done in three weeks. It was a big job, but it went surprisingly smoothly.

</template>
<template #vi>

Chúng tôi đã nỗ lực hết mình và hoàn thành trong ba tuần. Đó là công việc lớn, nhưng mọi thứ diễn ra suôn sẻ đến bất ngờ.

</template>
</Parallel>

