---
title: "How Restrictive Should a Structure Be?"
description: "Cấu trúc nên chặt chẽ đến đâu?"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Khung thành phần cắm được</span><span class=\"nav-en\">PLUGGABLE COMPONENT FRAMEWORK</span></span>"
  link: "/ch16/pluggable-component-framework"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Chủ nghĩa tối giản</span><span class=\"nav-en\">Minimalism</span></span>"
  link: "/ch16/minimalism"
---

<BiHeading anchor="how-restrictive-should-a-structure-be" en="How Restrictive Should a Structure Be?" vi="Cấu trúc nên chặt chẽ đến đâu?" />

<Parallel>
<template #en>

The large-scale structure patterns discussed in this chapter range from the very loose SYSTEM METAPHOR to the restrictive PLUGGABLE COMPONENT FRAMEWORK. Other structures are possible, of course, and even within a general structural pattern, there is a lot of choice about how restrictive to make the rules.

</template>
<template #vi>

Các mẫu cấu trúc quy mô lớn được thảo luận trong chương này dao động từ ẨN DỤ HỆ THỐNG rất lỏng lẻo đến KHUNG THÀNH PHẦN CẮM ĐƯỢC chặt chẽ. Tất nhiên, các cấu trúc khác cũng có thể, và ngay cả trong một mẫu cấu trúc chung, có nhiều lựa chọn về mức độ chặt chẽ của các quy tắc.

</template>
</Parallel>

<Parallel>
<template #en>

For example, RESPONSIBILITY LAYERS dictate a kind of factoring of model concepts and their dependencies, but you could add rules that would specify communication patterns between the layers.

</template>
<template #vi>

Ví dụ, CÁC LỚP TRÁCH NHIỆM quy định một kiểu cấu trúc hóa các khái niệm model và phụ thuộc của chúng, nhưng bạn có thể thêm các quy tắc chỉ định các mẫu giao tiếp giữa các lớp.

</template>
</Parallel>

<Parallel>
<template #en>

Consider a manufacturing plant where software directs each part to a machine where it is processed according to some recipe. The correct process is ordered from a Policy layer and executed in an Operations layer. But inevitably there will be mistakes made on the factory floor. The actual situation will not be consistent with the rules of the software. Now, an Operations layer must reflect the world as it is, which means that when a part is occasionally put in the wrong machine, that information must be accepted unconditionally. Somehow, this exceptional condition needs to be communicated to a higher layer. A decision-making layer can then use other policies to correct the situation, perhaps by rerouting the part to a repair process or by scrapping it. But Operations does not know anything about higher layers. The communication has to be done in a way that doesn't create two-way dependencies from the lower layers to the higher ones.

</template>
<template #vi>

Hãy xem xét một nhà máy sản xuất nơi phần mềm hướng dẫn từng bộ phận đến một máy xử lý theo một công thức nhất định. Quy trình đúng được yêu cầu từ lớp Chính sách và được thực hiện trong lớp Vận hành. Nhưng không thể tránh khỏi sẽ có sai lầm trên sàn nhà máy. Tình huống thực tế sẽ không nhất quán với các quy tắc của phần mềm. Bây giờ, lớp Vận hành phải phản ánh thế giới như nó đang là, có nghĩa là khi một bộ phận đôi khi bị đưa vào sai máy, thông tin đó phải được chấp nhận vô điều kiện. Bằng cách nào đó, điều kiện bất thường này cần được truyền đạt đến lớp cao hơn. Một lớp ra quyết định sau đó có thể sử dụng các chính sách khác để sửa chữa tình huống, có thể bằng cách định tuyến lại bộ phận đến một quy trình sửa chữa hoặc loại bỏ nó. Nhưng lớp Vận hành không biết gì về các lớp cao hơn. Việc giao tiếp phải được thực hiện theo cách không tạo ra các phụ thuộc hai chiều từ các lớp thấp hơn đến các lớp cao hơn.

</template>
</Parallel>

<Parallel>
<template #en>

Typically, this signaling would be done through some kind of event mechanism. The Operations objects would generate events whenever their state changed. Policy layer objects would listen for events of interest from the lower layers. When an event occurred that violated a rule, the rule would execute an action (part of the rule's definition) that makes the appropriate response, or it might generate an event for the benefit of some still higher layer.

</template>
<template #vi>

Thông thường, việc tín hiệu hóa này sẽ được thực hiện qua một cơ chế sự kiện nào đó. Các object Vận hành sẽ tạo ra các sự kiện bất cứ khi nào trạng thái của chúng thay đổi. Các object lớp Chính sách sẽ lắng nghe các sự kiện liên quan từ các lớp thấp hơn. Khi một sự kiện xảy ra vi phạm một quy tắc, quy tắc đó sẽ thực hiện một hành động (phần định nghĩa của quy tắc) đưa ra phản ứng phù hợp, hoặc nó có thể tạo ra một sự kiện cho lợi ích của một lớp cao hơn nào đó.

</template>
</Parallel>

<Parallel>
<template #en>

In the banking example, the values of assets change (Operations), shifting the values of segments of a portfolio. When these values exceed portfolio allocation limits (Policy), perhaps a trader is alerted, who can buy or sell assets to redress the balance.

</template>
<template #vi>

Trong ví dụ ngân hàng, giá trị của các tài sản thay đổi (Vận hành), làm dịch chuyển giá trị của các phân đoạn danh mục. Khi các giá trị này vượt quá giới hạn phân bổ danh mục (Chính sách), có thể một nhà giao dịch được cảnh báo, người đó có thể mua hoặc bán tài sản để cân bằng lại.

</template>
</Parallel>

<Parallel>
<template #en>

We could figure this out on a case-by-case basis, or we could decide on a consistent pattern for everyone to follow in interactions of objects of particular layers. A more restrictive structure increases uniformity, making the design easier to interpret. If the structure fits, the rules are likely to push developers toward good designs. Disparate pieces are likely to fit together better.

</template>
<template #vi>

Chúng ta có thể giải quyết điều này theo từng trường hợp, hoặc chúng ta có thể quyết định một mẫu nhất quán để mọi người tuân theo trong các tương tác của các object thuộc các lớp cụ thể. Một cấu trúc chặt chẽ hơn tăng tính đồng nhất, làm cho thiết kế dễ diễn giải hơn. Nếu cấu trúc phù hợp, các quy tắc có khả năng đẩy các lập trình viên hướng đến những thiết kế tốt. Các phần rời rạc có khả năng kết hợp tốt hơn.

</template>
</Parallel>

<Parallel>
<template #en>

On the other hand, the restrictions may take away flexibility that developers need. Very particular communication paths might be impractical to apply across BOUNDED CONTEXTS, especially in different implementation technologies, in a heterogeneous system.

</template>
<template #vi>

Mặt khác, các hạn chế có thể lấy đi sự linh hoạt mà lập trình viên cần. Các đường giao tiếp rất cụ thể có thể không thực tế để áp dụng trên nhiều BOUNDED CONTEXT, đặc biệt là với các công nghệ triển khai khác nhau, trong một hệ thống không đồng nhất.

</template>
</Parallel>

<Parallel>
<template #en>

So you have to fight the temptation to build frameworks and regiment the implementation of the large-scale structure. The most important contribution of the large-scale structure is conceptual coherence, and giving insight into the domain. Each structural rule should make development easier.

</template>
<template #vi>

Vì vậy, bạn phải chống lại cám dỗ xây dựng các framework và siết chặt việc triển khai cấu trúc quy mô lớn. Đóng góp quan trọng nhất của cấu trúc quy mô lớn là tính gắn kết khái niệm, và mang lại hiểu biết sâu sắc về miền bài toán. Mỗi quy tắc cấu trúc nên làm cho việc phát triển dễ dàng hơn.

</template>
</Parallel>

<BiHeading anchor="how-restrictive-should-a-structure-be-s1" en="Refactoring Toward a Fitting Structure" vi="Refactoring Toward a Fitting Structure" />

<Parallel>
<template #en>

In an era when the industry is shaking off excessive up-front design, some will see large-scale structure as a throwback to the bad old days of waterfall architecture. But in fact, the only way a useful structure can be found is from a very deep understanding of the domain and the problem, and the practical way to that understanding is an iterative development process.

</template>
<template #vi>

Trong một thời đại khi ngành đang bỏ đi thiết kế trước quá mức, một số người sẽ xem cấu trúc quy mô lớn như một sự trở lại với những ngày xấu xa của kiến trúc thác nước. Nhưng thực ra, cách duy nhất để tìm ra một cấu trúc hữu ích là từ sự hiểu biết rất sâu về miền bài toán và vấn đề, và con đường thực tế đến sự hiểu biết đó là một quá trình phát triển lặp đi lặp lại.

</template>
</Parallel>

<Parallel>
<template #en>

A team committed to EVOLVING ORDER must fearlessly rethink the large-scale structure throughout the project life cycle. The team should not saddle itself with a structure conceived of early on, when no one understood the domain or the requirements very well.

</template>
<template #vi>

Một nhóm cam kết với TRẬT TỰ TIẾN HÓA phải không ngại ngùng suy nghĩ lại cấu trúc quy mô lớn trong suốt vòng đời dự án. Nhóm không nên tự mình gánh chịu một cấu trúc được hình thành từ sớm, khi chưa ai hiểu rõ miền bài toán hay các yêu cầu.

</template>
</Parallel>

<Parallel>
<template #en>

Unfortunately, that evolution means that your final structure will not be available at the start, and that means that you will have to refactor to impose it as you go along. This can be expensive and difficult, but it is necessary. There are some general ways of controlling the cost and maximizing the gain.

</template>
<template #vi>

Thật không may, sự phát triển đó có nghĩa là cấu trúc cuối cùng của bạn sẽ không có sẵn ngay từ đầu, và điều đó có nghĩa là bạn sẽ phải tái cấu trúc để áp đặt nó trong quá trình thực hiện. Điều này có thể tốn kém và khó khăn, nhưng là cần thiết. Có một số cách chung để kiểm soát chi phí và tối đa hóa lợi nhuận.

</template>
</Parallel>

