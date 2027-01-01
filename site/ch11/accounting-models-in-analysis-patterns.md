---
title: "Accounting Models in Analysis Patterns"
description: "Mô hình kế toán trong Analysis Patterns"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Chương 11: Áp dụng Analysis Pattern</span><span class=\"nav-en\">Chapter 11: Applying Analysis Patterns</span></span>"
  link: "/ch11/chapter-intro"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Góc nhìn vào tiến trình nightly batch</span><span class=\"nav-en\">Insight into the Nightly Batch</span></span>"
  link: "/ch11/insight-into-the-nightly-batch"
---

<BiHeading anchor="accounting-models-in-analysis-patterns" en="Accounting Models in Analysis Patterns" vi="Mô hình kế toán trong Analysis Patterns" />

<Parallel>
<template #en>

Business applications of all sorts track accounts, which hold things of value, typically money. In a lot of applications, it isn't enough to keep track of the amount in an account. It is essential to account for and control each change to that amount. That is the motivation for the most basic of the accounting models.

</template>
<template #vi>

Các ứng dụng nghiệp vụ đủ loại đều theo dõi các account — nơi lưu giữ những thứ có giá trị, thường là tiền. Trong rất nhiều ứng dụng, chỉ theo dõi số dư của một account là chưa đủ. Điều cốt yếu là phải hạch toán và kiểm soát từng thay đổi đối với số dư đó. Đó là động lực đứng sau mô hình kế toán cơ bản nhất.

</template>
</Parallel>

<Parallel>
<template #en>

<FigRef figs="11.2">Figure 11.2</FigRef> A basic accounting

</template>
<template #vi>

<FigRef figs="11.2">Hình 11.2</FigRef> Một mô hình kế toán cơ bản

</template>
</Parallel>

<Parallel>
<template #en>

model Value can be added by inserting an Entry. Value can be removed by inserting a negative Entry. Entries are never removed, so the whole history is retained. The balance is the combined effect of all Entries. This balance could be computed on demand or cached, an implementation decision that is encapsulated by the Account interface.

</template>
<template #vi>

mô hình Giá trị có thể được thêm vào bằng cách chèn một bút toán. Giá trị có thể được bớt đi bằng cách chèn một bút toán âm. Các bút toán không bao giờ bị xóa, nên toàn bộ lịch sử được lưu giữ. Số dư là kết quả tổng hợp của tất cả các bút toán. Số dư này có thể được tính theo yêu cầu hoặc lưu vào bộ nhớ đệm — đó là quyết định triển khai được đóng gói trong giao diện Account.

</template>
</Parallel>

<Parallel>
<template #en>

<FigRef figs="11.3">Figure 11.3</FigRef> A transaction model

</template>
<template #vi>

<FigRef figs="11.3">Hình 11.3</FigRef> Một mô hình giao dịch

</template>
</Parallel>

<figure id="fig-11-3" data-figs="11.3">
  <img src="/figs/ch11/fig-11-3.png" alt="Fig. 11.3" />
  <figcaption><strong>Fig. 11.3</strong> A transaction model<br><strong>Hình 11.3</strong> Một model giao dịch</figcaption>
</figure>

<Parallel>
<template #en>

A basic principle of accounting is conservation. Money doesn't appear out of nowhere, nor does it disappear without a trace. It is only moved from one Account to another.

</template>
<template #vi>

Một nguyên tắc cơ bản của kế toán là bảo toàn. Tiền không tự nhiên xuất hiện, cũng không biến mất không để lại dấu vết. Nó chỉ được chuyển từ account này sang account khác.

</template>
</Parallel>

<figure id="fig-11-2" data-figs="11.2">
  <img src="/figs/ch11/fig-11-2.png" alt="Fig. 11.2" />
  <figcaption><strong>Fig. 11.2</strong> A basic accounting<br><strong>Hình 11.2</strong> Một model kế toán cơ bản</figcaption>
</figure>

<Parallel>
<template #en>

This is the well-established concept of double-entry bookkeeping: Every credit has a matching debit. Of course, like other conservation principles, it applies only to a closed system, one that includes all sources and sinks. Many simple applications do not require this rigor.

</template>
<template #vi>

Đây là khái niệm kế toán kép đã được thiết lập vững chắc: mỗi bút toán có nợ đều có một bút toán có tín tương ứng. Dĩ nhiên, như các nguyên tắc bảo toàn khác, nó chỉ áp dụng cho một hệ thống đóng — hệ thống bao gồm tất cả các nguồn và điểm đích. Nhiều ứng dụng đơn giản không đòi hỏi sự chặt chẽ này.

</template>
</Parallel>

<Parallel>
<template #en>

In his book, Fowler includes more elaborate forms of these models and considerable discussion of the trade-offs.

</template>
<template #vi>

Trong cuốn sách của mình, Fowler đưa vào những dạng phức tạp hơn của các mô hình này và thảo luận đáng kể về những sự đánh đổi.

</template>
</Parallel>

<Parallel>
<template #en>

This reading gives the developer (Developer 1) several new ideas. She shows the chapter to a colleague (Developer 2) who has been working on some of the interest calculation logic with her and who wrote the nightly batch program. Together, they rough out a change to their model, incorporating some of the model elements they've read about.

</template>
<template #vi>

Việc đọc này mang lại cho lập trình viên (Developer 1) một vài ý tưởng mới. Bà chia sẻ chương sách với một đồng nghiệp (Developer 2) — người đã cùng bà làm việc trên một phần logic tính lãi và là người viết chương trình nightly batch. Cùng nhau, họ phác thảo một sự thay đổi cho mô hình, kết hợp một số thành phần mô hình mà họ vừa đọc được.

</template>
</Parallel>

<figure id="fig-11-4" data-figs="11.4">
  <img src="/figs/ch11/fig-11-4.png" alt="Fig. 11.4" />
  <figcaption><strong>Fig. 11.4</strong> The new model proposal<br><strong>Hình 11.4</strong> Đề xuất model mới</figcaption>
</figure>

<Parallel>
<template #en>

Then they pull in their domain expert (Expert) for a discussion of their new model ideas.

</template>
<template #vi>

Sau đó họ mời chuyên gia nghiệp vụ (Expert) vào để thảo luận về các ý tưởng mô hình mới.

</template>
</Parallel>

<Parallel>
<template #en>

- Developer 1: With this new model, we make an Entry into the Interest Account for the interest earned, rather than just adjusting the interestDueAmount. Then, another Entry for the payment balances it out.
- Expert: So now we'd be able to see a history of all the interest accruals as well as the payment history? That's something we've been wanting.
- Developer 2: I'm not sure we've used "Transaction" quite right. The definition talks about moving money from one Account to another, not two entries that balance each other in the same Account.
- Developer 1: That's a good point. I was also worried that the book seems to make quite a point about the transaction being created all at once. The interest payments can be several days late.
- Expert: Those payments aren't necessarily late. There is a lot of flexibility in when they pay.
- Developer 1: So this may be a blind alley. I was thinking we might have identified some implicit concepts. Having the Interest Calculator create Entry objects does seem to communicate better. And Transaction seemed to neatly tie together the calculated interest with the payment.

</template>
<template #vi>

- Developer 1: Với mô hình mới này, chúng ta tạo một bút toán vào Interest Account cho khoản lãi kiếm được, thay vì chỉ điều chỉnh interestDueAmount. Sau đó, một bút toán khác cho khoản thanh toán sẽ cân bằng lại.
- Expert: Vậy bây giờ chúng ta có thể xem lịch sử của tất cả các accrual lãi cũng như lịch sử thanh toán? Đó là điều chúng tôi vẫn mong muốn từ lâu.
- Developer 2: Tôi không chắc chúng ta đã dùng "Transaction" hoàn toàn đúng. Định nghĩa nói về việc chuyển tiền từ account này sang account khác, không phải hai bút toán cân bằng nhau trong cùng một account.
- Developer 1: Điểm đó chính xác. Tôi cũng lo rằng cuốn sách có vẻ nhấn mạnh khá nhiều việc transaction phải được tạo ra cùng một lúc. Các khoản thanh toán lãi có thể đến muộn vài ngày.
- Expert: Những khoản thanh toán đó không nhất thiết là trễ. Có rất nhiều linh hoạt về thời điểm họ trả.
- Developer 1: Vậy đây có thể là ngõ cụt. Tôi đang nghĩ rằng chúng ta có thể đã xác định được một số khái niệm ẩn. Việc Interest Calculator tạo ra các đối tượng Entry có vẻ truyền đạt ý nghĩa tốt hơn. Và Transaction có vẻ gắn kết gọn gàng lãi được tính với khoản thanh toán.

</template>
</Parallel>

<Parallel>
<template #en>

- Expert: Why do we need to tie together the accrual to the payment? They are separate postings in the accounting system. The balance on the Account is the main thing. Along with the individual Entries, we really have what we need.
- Developer 2: You mean you don't track whether they've made the interest payment?
- Expert: Well, of course we do. But it isn't as simple as this one-accrual/ one-payment scheme of yours.
- Developer 2: It could actually simplify a lot of things to stop worrying about that connection.
- Developer 1: OK, how about this? [Takes copy of old class diagram and starts sketching modifications] By the way, you used the word accruals a few times. Could you clarify what it means?
- Expert: Sure. An accrual is just when you account for an expense or income at the time it is incurred, never mind when money actually changes hands. So, we accrue interest every day, but at the end of the month (for example) we receive a payment against it.
- Developer 1: Yes, we really needed a word like that. OK, how does this look?
- Developer 1: Now we can get rid of all the complications that were in the calculator from relating payments, and we've introduced the term accruals, which reveals the intent better.
- Expert: So we're not going to have the Account object? I was looking forward to being able to see everything together there, with the accruals and the payments and a balance.

</template>
<template #vi>

- Expert: Tại sao chúng ta cần gắn kết accrual với khoản thanh toán? Chúng là những ghi sổ riêng biệt trong hệ thống kế toán. Số dư trên Account mới là điều quan trọng nhất. Cùng với các bút toán riêng lẻ, chúng ta đã có đủ những gì cần.
- Developer 2: Ý anh là anh không theo dõi xem họ có thực hiện thanh toán lãi không?
- Expert: Tất nhiên là có. Nhưng nó không đơn giản như cái sơ đồ một-accrual/một-thanh toán của các anh.
- Developer 2: Thực ra bỏ qua mối liên kết đó có thể đơn giản hóa được rất nhiều thứ.
- Developer 1: OK, thế này thì sao? [Lấy bản sao sơ đồ lớp cũ và bắt đầu phác thảo chỉnh sửa] Nhân tiện, anh dùng từ "accruals" vài lần rồi. Anh có thể làm rõ nghĩa của nó không?
- Expert: Được. Accrual đơn giản là khi bạn hạch toán một khoản chi phí hoặc thu nhập vào thời điểm nó phát sinh, bất kể khi nào tiền thực sự đổi chủ. Vì vậy, chúng ta dồn tích lãi mỗi ngày, nhưng vào cuối tháng (chẳng hạn) chúng ta nhận được một khoản thanh toán để đối ứng.
- Developer 1: Đúng, chúng ta thực sự cần một từ như thế. OK, cái này trông thế nào?
- Developer 1: Bây giờ chúng ta có thể loại bỏ tất cả những phức tạp trong calculator từ việc liên kết các khoản thanh toán, và chúng ta đã đưa vào thuật ngữ "accruals", thể hiện ý định rõ ràng hơn.
- Expert: Vậy chúng ta sẽ không có đối tượng Account nữa sao? Tôi đang trông đợi được nhìn thấy mọi thứ cùng nhau ở đó, với các accrual, các khoản thanh toán và một số dư.

</template>
</Parallel>

<Parallel>
<template #en>

<FigRef figs="11.5">Figure 11.5</FigRef> Original class diagram, accruals separated from payment

</template>
<template #vi>

<FigRef figs="11.5">Hình 11.5</FigRef> Sơ đồ lớp ban đầu, accrual tách riêng khỏi thanh toán

</template>
</Parallel>

<figure id="fig-11-5" data-figs="11.5">
  <img src="/figs/ch11/fig-11-5.png" alt="Fig. 11.5" />
  <figcaption><strong>Fig. 11.5</strong> Original class diagram, accruals separated from payment<br><strong>Hình 11.5</strong> Sơ đồ lớp gốc, accrual tách khỏi thanh toán</figcaption>
</figure>

<Parallel>
<template #en>

Developer 1: Really?! Well in that case, maybe this would work. [Takes other diagram and sketches]

</template>
<template #vi>

Developer 1: Thật sao?! Vậy thì trong trường hợp đó, có lẽ cái này sẽ hiệu quả. [Lấy sơ đồ kia và phác thảo]

</template>
</Parallel>

<figure id="fig-11-6" data-figs="11.6">
  <img src="/figs/ch11/fig-11-6.png" alt="Fig. 11.6" />
  <figcaption><strong>Fig. 11.6</strong> The account-based diagram, without Transaction<br><strong>Hình 11.6</strong> Sơ đồ theo Account, không còn Transaction</figcaption>
</figure>

<Parallel>
<template #en>

Expert: That actually looks pretty good!

</template>
<template #vi>

Expert: Cái đó trông có vẻ ổn đấy!

</template>
</Parallel>

<Parallel>
<template #en>

Developer 2: The batch script will be easy to change to use these new objects.

</template>
<template #vi>

Developer 2: Script batch sẽ dễ thay đổi để dùng các đối tượng mới này.

</template>
</Parallel>

<Parallel>
<template #en>

Developer 1: It will take a few days to get the new Interest Calculator working. There are quite a few tests to change. But the test will read clearer afterward.

</template>
<template #vi>

Developer 1: Sẽ mất vài ngày để Interest Calculator mới hoạt động được. Có khá nhiều test cần thay đổi. Nhưng sau đó các test sẽ dễ đọc hơn.

</template>
</Parallel>

<Parallel>
<template #en>

The two developers went off and started refactoring based on the new model. As they got their hands on the code, tightening up the design, they had insights that refined the model.

</template>
<template #vi>

Hai lập trình viên rời đi và bắt đầu tái cấu trúc dựa trên mô hình mới. Khi bắt tay vào code, siết chặt thiết kế, họ có những hiểu biết mới giúp tinh chỉnh mô hình.

</template>
</Parallel>

<Parallel>
<template #en>

Entries were subclassed into Payment and Accrual because closer inspection revealed slightly different responsibilities in the application for these, and because they were both important domain concepts. On the other hand, there was no conceptual or behavioral distinction between Entries based on whether they resulted from fees or interest. They simply appeared in the appropriate Account.

</template>
<template #vi>

Các bút toán được chia thành hai lớp con Payment và Accrual vì khi xem xét kỹ hơn, chúng có những trách nhiệm hơi khác nhau trong ứng dụng, và vì cả hai đều là các khái niệm nghiệp vụ quan trọng. Mặt khác, không có sự phân biệt về khái niệm hay hành vi giữa các bút toán dựa trên việc chúng xuất phát từ phí hay lãi. Chúng đơn giản xuất hiện trong Account phù hợp.

</template>
</Parallel>

<Parallel>
<template #en>

Yet, unfortunately, the developers found they had to give up this last abstraction for the implementation. Data was stored in relational tables, and the project standard was to make those tables interpretable without running the program. This meant keeping fee entries and interest entries in separate tables. The only way for developers to do this, using their particular object-relational mapping framework, was to make concrete subclasses (Fee Payments, Interest Payments, and so on). With different infrastructure, they might have avoided this clumsy expansion.

</template>
<template #vi>

Tuy nhiên, thật đáng tiếc, các lập trình viên thấy rằng họ phải từ bỏ sự trừu tượng cuối cùng này cho quá trình triển khai. Dữ liệu được lưu trong các bảng quan hệ, và tiêu chuẩn của dự án là làm cho các bảng đó có thể đọc được mà không cần chạy chương trình. Điều này có nghĩa là phải giữ các bút toán phí và bút toán lãi trong các bảng riêng biệt. Cách duy nhất để các lập trình viên thực hiện điều này, với framework ánh xạ đối tượng-quan hệ cụ thể của họ, là tạo các lớp con cụ thể (Fee Payments, Interest Payments, v.v.). Với hạ tầng khác, họ có thể đã tránh được sự mở rộng vụng về này.

</template>
</Parallel>

<Parallel>
<template #en>

I threw this twist into this largely fictitious story to represent the rub of reality that we encounter all the time. We have to make calculated compromises and then move on without letting it throw us off our MODEL-DRIVEN DESIGN.

</template>
<template #vi>

Tôi thêm tình tiết éo le này vào câu chuyện phần lớn là hư cấu này để thể hiện sự ma sát của thực tế mà chúng ta gặp phải mọi lúc. Chúng ta phải thực hiện những sự nhượng bộ có tính toán và sau đó tiến lên mà không để nó làm chệch hướng MODEL-DRIVEN DESIGN của chúng ta.

</template>
</Parallel>

<Parallel>
<template #en>

<FigRef figs="11.7">Figure 11.7</FigRef> The class diagram after the implementation

</template>
<template #vi>

<FigRef figs="11.7">Hình 11.7</FigRef> Sơ đồ lớp sau khi triển khai

</template>
</Parallel>

<figure id="fig-11-7" data-figs="11.7">
  <img src="/figs/ch11/fig-11-7.png" alt="Fig. 11.7" />
  <figcaption><strong>Fig. 11.7</strong> The class diagram after the implementation<br><strong>Hình 11.7</strong> Sơ đồ lớp sau khi cài đặt</figcaption>
</figure>

<Parallel>
<template #en>

The new design was much easier to analyze and test because the most complex functionality is in SIDE-EFFECT-FREE FUNCTIONS. The remaining command has simple code (because it calls various FUNCTIONS) and is characterized by ASSERTIONS.

</template>
<template #vi>

Thiết kế mới dễ phân tích và kiểm thử hơn nhiều vì phần chức năng phức tạp nhất nằm trong các SIDE-EFFECT-FREE FUNCTION. Phần lệnh còn lại có code đơn giản (vì nó gọi các FUNCTION khác nhau) và được đặc trưng bởi các ASSERTION.

</template>
</Parallel>

<Parallel>
<template #en>

Sometimes there are parts of our programs that we don't even suspect have the potential to benefit from a domain model. They may have started very simply and evolved mechanistically. They seem like complicated application code, rather than domain logic. Analysis patterns can be particularly helpful in showing us these blind spots.

</template>
<template #vi>

Đôi khi trong chương trình của chúng ta có những phần mà chúng ta chưa từng nghi ngờ là có tiềm năng hưởng lợi từ một domain model. Chúng có thể khởi đầu rất đơn giản và tiến hóa một cách máy móc. Chúng trông như code ứng dụng phức tạp, chứ không như logic domain. Các analysis pattern đặc biệt hữu ích vì chỉ ra cho ta những vùng mù này.

</template>
</Parallel>

<Parallel>
<template #en>

In the following example, a developer has a new insight into the black box of the nightly batch, which had not been considered domain oriented.

</template>
<template #vi>

Trong ví dụ tiếp theo, một lập trình viên có hiểu biết mới về hộp đen nightly batch — thứ chưa từng được coi là hướng domain.

</template>
</Parallel>

