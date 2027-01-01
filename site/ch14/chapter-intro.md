---
title: "Chapter 14: Maintaining Model Integrity"
description: "Chương 14: Giữ gìn tính nguyên vẹn của mô hình"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Phần IV: Thiết kế chiến lược</span><span class=\"nav-en\">Part IV: Strategic Design</span></span>"
  link: "/ch14/part-4-intro"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Bounded Context — bối cảnh giới hạn</span><span class=\"nav-en\">BOUNDED CONTEXT</span></span>"
  link: "/ch14/bounded-context"
---

<BiHeading :level="1" anchor="ch14-title" en="Chapter 14: Maintaining Model Integrity" vi="Chương 14: Giữ gìn tính nguyên vẹn của mô hình" />

<Parallel>
<template #en>

Ionce worked on a project where several teams were working in parallel on a major new system. One day, the team working on the customer-invoicing module was ready to implement an object they called Charge, when they discovered that another team had already built one. Diligently, they set out to reuse the existing object. They discovered it didn't have an "expense code," so they added one. It already had the "posted amount" attribute they needed. They had been planning to call it "amount due," but-what's in a name?-they changed it. Adding a few more methods and associations, they got something that looked like what they wanted, without disturbing what was there. They had to ignore many associations they didn't need, but their application module ran.

</template>
<template #vi>

Có lần tôi làm việc trong một dự án mà nhiều nhóm đang làm song song trên một hệ thống lớn hoàn toàn mới. Một ngày nọ, nhóm đang xây dựng module lập hoá đơn khách hàng đã sẵn sàng triển khai một đối tượng mà họ đặt tên là Charge, thì phát hiện ra nhóm khác đã xây nó rồi. Một cách có trách nhiệm, họ cố gắng tái sử dụng đối tượng đó. Họ phát hiện nó thiếu trường "expense code", nên họ thêm vào. Nó đã có thuộc tính "posted amount" mà họ cần. Họ từng định đặt tên là "amount due", nhưng — tên thì có nghĩa gì — họ thay đổi luôn. Thêm vài phương thức và liên kết nữa, họ có được thứ trông như thứ họ muốn, mà không làm xáo trộn những gì đã có. Họ phải bỏ qua nhiều liên kết không cần thiết, nhưng module ứng dụng của họ vẫn chạy được.

</template>
</Parallel>

<Parallel>
<template #en>

A few days later, mysterious problems surfaced in the billpayment application module for which the Charge had originally been written. Strange Charges appeared that no one remembered entering and that didn't make any sense. The program began to crash when some functions were used, particularly the month-to-date tax report. Investigation revealed that the crash resulted when a function was used that summed up the amount deductible for all the current month's payments. The mystery records had no value in the "percent deductible" field, although the validation of the data-entry application required it and even put in a default value.

</template>
<template #vi>

Vài ngày sau, những vấn đề bí ẩn bắt đầu xuất hiện trong module ứng dụng thanh toán hoá đơn — nơi Charge ban đầu được viết ra. Những Charge kỳ lạ hiện ra mà không ai nhớ là đã nhập vào và chẳng có ý nghĩa gì. Chương trình bắt đầu bị lỗi khi dùng một số chức năng nhất định, đặc biệt là báo cáo thuế tháng hiện tại. Điều tra cho thấy lỗi xảy ra khi dùng một hàm tính tổng số tiền được khấu trừ cho tất cả các khoản thanh toán trong tháng hiện tại. Những bản ghi bí ẩn đó không có giá trị trong trường "percent deductible", dù ứng dụng nhập liệu có kiểm tra bắt buộc trường này và thậm chí tự điền giá trị mặc định.

</template>
</Parallel>

<Parallel>
<template #en>

The problem was that these two groups had different models, but they did not realize it, and there were no processes in place to detect it. Each made assumptions about the nature of a charge that were useful in their context (billing customers versus paying vendors). When their code was combined without resolving these contradictions, the result was unreliable software.

</template>
<template #vi>

Vấn đề là hai nhóm có các mô hình khác nhau, nhưng họ không nhận ra điều đó, và không có quy trình nào để phát hiện ra. Mỗi nhóm đã giả định về bản chất của một charge theo cách phù hợp trong context của họ (lập hoá đơn cho khách hàng so với thanh toán cho nhà cung cấp). Khi mã của họ được kết hợp mà không giải quyết những mâu thuẫn này, kết quả là phần mềm không đáng tin cậy.

</template>
</Parallel>

<Parallel>
<template #en>

If only they had been more aware of this reality, they could have consciously decided how to deal with it. That might have meant working together to hammer out a common model and then writing an automated test suite to prevent future surprises. Or it might simply have meant an agreement to develop separate models and keep hands off each other's code. Either way, it starts with an explicit agreement on the boundaries within which each model applies.

</template>
<template #vi>

Giá như họ ý thức rõ hơn về thực tế này, họ đã có thể cân nhắc cách xử lý có chủ đích. Điều đó có thể có nghĩa là làm việc cùng nhau để thống nhất ra một mô hình chung rồi viết bộ kiểm thử tự động để ngăn những bất ngờ sau này. Hoặc đơn giản hơn, chỉ cần thỏa thuận phát triển các mô hình riêng biệt và không đụng vào mã của nhau. Dù theo cách nào, tất cả cũng bắt đầu từ một thỏa thuận tường minh về ranh giới áp dụng của từng mô hình.

</template>
</Parallel>

<Parallel>
<template #en>

What did they do once they knew about the problem? They created separate Customer Charge and Supplier Charge classes and defined each according to the needs of the corresponding team. The immediate problem having been solved, they went back to doing things just as before. Oh well.

</template>
<template #vi>

Sau khi biết về vấn đề thì họ đã làm gì? Họ tạo ra hai class riêng biệt là Customer Charge và Supplier Charge, rồi định nghĩa từng class theo nhu cầu của nhóm tương ứng. Vấn đề trước mắt được giải quyết xong, họ quay lại làm việc y như cũ. Thôi vậy.

</template>
</Parallel>

<Parallel>
<template #en>

Although we seldom think about it explicitly, the most fundamental requirement of a model is that it be internally consistent; that its terms always have the same meaning, and that it contain no contradictory rules. The internal consistency of a model, such that each term is unambiguous and no rules contradict, is called unification. A model is meaningless unless it is logically consistent. In an ideal world, we would have a single model spanning the whole domain of the enterprise. This model would be unified, without any contradictory or overlapping definitions of terms. Every logical statement about the domain would be consistent.

</template>
<template #vi>

Mặc dù hiếm khi nghĩ đến một cách tường minh, yêu cầu cơ bản nhất của một mô hình là nó phải nhất quán nội tại; các thuật ngữ luôn có cùng một nghĩa, và không có quy tắc nào mâu thuẫn nhau. Sự nhất quán nội tại của một mô hình — mỗi thuật ngữ không có sự mơ hồ và không có quy tắc nào mâu thuẫn — được gọi là *thống nhất hóa*. Một mô hình không có ý nghĩa gì trừ khi nó nhất quán về mặt logic. Trong thế giới lý tưởng, chúng ta sẽ có một mô hình duy nhất bao trùm toàn bộ miền của doanh nghiệp. Mô hình đó sẽ được thống nhất, không có các định nghĩa thuật ngữ mâu thuẫn hay chồng chéo. Mọi phát biểu logic về miền đều nhất quán.

</template>
</Parallel>

<Parallel>
<template #en>

But the world of large systems development is not the ideal world. To maintain that level of unification in an entire enterprise system is more trouble than it is worth. It is necessary to allow multiple models to develop in different parts of the system, but we need to make careful choices about which parts of the system will be allowed to diverge and what their relationship to each other will be. We need ways of keeping crucial parts of the model tightly unified. None of this happens by itself or through good intentions. It happens only through conscious design decisions and institution of specific processes. Total unification of the domain model for a large system will not be feasible or cost-effective.

</template>
<template #vi>

Nhưng thế giới phát triển hệ thống lớn không phải là thế giới lý tưởng. Duy trì mức độ thống nhất đó trong toàn bộ hệ thống doanh nghiệp tốn công hơn mức đáng làm. Việc cho phép nhiều mô hình phát triển ở các phần khác nhau của hệ thống là điều cần thiết, nhưng chúng ta cần đưa ra những lựa chọn cẩn thận về phần nào của hệ thống sẽ được phép phân kỳ và mối quan hệ giữa chúng với nhau sẽ ra sao. Chúng ta cần những cách để giữ cho những phần quan trọng của mô hình được thống nhất chặt chẽ. Không điều nào trong số này tự xảy ra hay đến từ thiện chí. Chúng chỉ xảy ra thông qua các quyết định thiết kế có chủ đích và việc thiết lập các quy trình cụ thể. Việc thống nhất hoàn toàn mô hình miền cho một hệ thống lớn sẽ không khả thi cũng không hiệu quả về chi phí.

</template>
</Parallel>

<Parallel>
<template #en>

Sometimes people fight this fact. Most people see the price that multiple models exact by limiting integration and making communication cumbersome. On top of that, having more than one model somehow seems inelegant. This resistance to multiple models sometimes leads to very ambitious attempts to unify all the software in a large project under a single model. I know I've been guilty of this kind of overreaching. But consider the risks.

</template>
<template #vi>

Đôi khi người ta chống lại thực tế này. Hầu hết mọi người đều thấy cái giá mà nhiều mô hình đặt ra bằng cách hạn chế tích hợp và làm cho giao tiếp trở nên cồng kềnh. Thêm vào đó, có nhiều hơn một mô hình bằng cách nào đó có vẻ không thanh lịch. Sự kháng cự với nhiều mô hình đôi khi dẫn đến những nỗ lực rất tham vọng nhằm thống nhất toàn bộ phần mềm trong một dự án lớn dưới một mô hình duy nhất. Tôi biết mình cũng đã phạm lỗi kiểu lấn quá mức này. Nhưng hãy xem xét những rủi ro.

</template>
</Parallel>

<Parallel>
<template #en>

1. Too many legacy replacements may be attempted at once.
2. Large projects may bog down because the coordination overhead exceeds their abilities.
3. Applications with specialized requirements may have to use models that don't fully satisfy their needs, forcing them to put behavior elsewhere.
4. Conversely, attempting to satisfy everyone with a single model may lead to complex options that make the model difficult to use.

</template>
<template #vi>

1. Có thể người ta cố thay thế quá nhiều hệ thống cũ cùng một lúc.
2. Các dự án lớn có thể sa lầy vì chi phí phối hợp vượt quá khả năng của họ.
3. Các ứng dụng có yêu cầu chuyên biệt có thể phải dùng những mô hình không đáp ứng đầy đủ nhu cầu của mình, buộc họ phải đặt hành vi ở chỗ khác.
4. Ngược lại, cố gắng thỏa mãn tất cả mọi người bằng một mô hình duy nhất có thể dẫn đến các tùy chọn phức tạp làm cho mô hình khó sử dụng.

</template>
</Parallel>

<Parallel>
<template #en>

What's more, model divergences are as likely to come from political fragmentation and differing management priorities as from technical concerns. And the emergence of different models can be a result of team organization and development process. So even when no technical factor prevents full integration, the project may still face multiple models.

</template>
<template #vi>

Hơn nữa, sự phân kỳ mô hình có khả năng đến từ sự phân mảnh về chính trị và các ưu tiên quản lý khác nhau không kém gì từ các vấn đề kỹ thuật. Và sự xuất hiện của các mô hình khác nhau có thể là kết quả của tổ chức nhóm và quy trình phát triển. Vì vậy, ngay cả khi không có yếu tố kỹ thuật nào ngăn cản việc tích hợp hoàn toàn, dự án vẫn có thể đối mặt với nhiều mô hình.

</template>
</Parallel>

<Parallel>
<template #en>

Given that it isn't feasible to maintain a unified model for an entire enterprise, we don't have to leave ourselves at the mercy of events. Through a combination of proactive decisions about what should be unified and pragmatic recognition of what is not unified, we can create a clear, shared picture of the situation. With that in hand, we can set about making sure that the parts we want to unify stay that way, and the parts that are not unified don't cause confusion or corruption.

</template>
<template #vi>

Vì việc duy trì một mô hình thống nhất cho toàn bộ doanh nghiệp là không khả thi, chúng ta không nhất thiết phải phó mặc mình cho những gì xảy ra. Thông qua sự kết hợp giữa các quyết định chủ động về những gì nên được thống nhất và sự nhận thức thực tế về những gì chưa được thống nhất, chúng ta có thể tạo ra một bức tranh rõ ràng, được chia sẻ về tình hình. Từ đó, chúng ta có thể bắt đầu đảm bảo rằng những phần chúng ta muốn thống nhất vẫn giữ nguyên như vậy, còn những phần không thống nhất không gây ra nhầm lẫn hay làm hỏng mô hình.

</template>
</Parallel>

<Parallel>
<template #en>

We need a way to mark the boundaries and relationships between different models. We need to choose our strategy consciously and then follow our strategy consistently.

</template>
<template #vi>

Chúng ta cần một cách để đánh dấu các ranh giới và mối quan hệ giữa các mô hình khác nhau. Chúng ta cần lựa chọn chiến lược của mình một cách có chủ đích rồi tuân theo nhất quán.

</template>
</Parallel>

<Parallel>
<template #en>

This chapter lays out techniques for recognizing, communicating, and choosing the limits of a model and its relationships to others. It all starts with mapping the current terrain of the project. A BOUNDED CONTEXT defines the range of applicability of each model, while a CONTEXT MAP gives a global overview of the project's contexts and the relationships between them. This reduction of ambiguity will, in and of itself, change the way things happen on the project, but it isn't necessarily enough. Once we have a CONTEXT BOUNDED, a process of CONTINUOUS INTEGRATION will keep the model unified.

</template>
<template #vi>

Chương này trình bày các kỹ thuật để nhận biết, truyền đạt và lựa chọn giới hạn của một mô hình cũng như mối quan hệ của nó với các mô hình khác. Tất cả bắt đầu từ việc lập bản đồ địa hình hiện tại của dự án. Một bounded context xác định phạm vi áp dụng của từng mô hình, trong khi Context Map đưa ra cái nhìn tổng thể về các context của dự án và mối quan hệ giữa chúng. Sự giảm bớt mơ hồ này, tự nó, sẽ thay đổi cách mọi thứ diễn ra trong dự án, nhưng chưa chắc đã đủ. Sau khi đã xác định được một bounded context, quy trình *tích hợp liên tục* sẽ giữ cho mô hình được thống nhất.

</template>
</Parallel>

<Parallel>
<template #en>

Then, starting from this stable situation, we can start to migrate toward more effective strategies for BOUNDING CONTEXTS and relating them, ranging from closely allied contexts with SHARED KERNELS to loosely coupled models that go their SEPARATE WAYS.

</template>
<template #vi>

Sau đó, xuất phát từ tình trạng ổn định này, chúng ta có thể bắt đầu chuyển dịch sang các chiến lược hiệu quả hơn để xác định bounded context và liên kết chúng với nhau, từ các context liên minh chặt chẽ với Shared Kernel đến các mô hình kết nối lỏng lẻo theo Separate Ways.

</template>
</Parallel>

<img class="fig-inline" src="/figs/ch14/misc-059.png" alt="illustration" />

