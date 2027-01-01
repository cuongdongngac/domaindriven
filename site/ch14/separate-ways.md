---
title: "SEPARATE WAYS"
description: "Separate Ways — chia ngã"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Anticorruption Layer — lớp chống ăn mòn</span><span class=\"nav-en\">ANTICORRUPTION LAYER</span></span>"
  link: "/ch14/anticorruption-layer"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Open Host Service</span><span class=\"nav-en\">OPEN HOST SERVICE</span></span>"
  link: "/ch14/open-host-service"
---

<BiHeading anchor="separate-ways" en="SEPARATE WAYS" vi="Separate Ways — chia ngã" />

<img class="fig-inline" src="/figs/ch14/misc-072.png" alt="illustration" />

<Parallel>
<template #en>

We must ruthlessly scope requirements. Two sets of functionality with no indispensable relationship can be cut loose from each other.

</template>
<template #vi>

Chúng ta phải xác định phạm vi yêu cầu một cách không thương tiếc. Hai tập chức năng không có mối quan hệ thiết yếu với nhau có thể được tách rời khỏi nhau.

</template>
</Parallel>

<Parallel>
<template #en>

❊ ❊ ❊

</template>
<template #vi>

❊ ❊ ❊

</template>
</Parallel>

<Parallel>
<template #en>

**Integration is always expensive. Sometimes the benefit is small.**

</template>
<template #vi>

**Tích hợp luôn tốn kém. Đôi khi lợi ích rất nhỏ.**

</template>
</Parallel>

<Parallel>
<template #en>

In addition to the usual expense of coordinating teams, integration forces compromises. The simple specialized model that can satisfy a particular need must give way to the more abstract model that can handle all situations. Perhaps some completely different technology could provide certain features very easily, but it is difficult to integrate. Maybe some team is just so hard to get along with that nothing works very well when other teams try to collaborate with them.

</template>
<template #vi>

Ngoài chi phí thông thường của việc phối hợp các nhóm, tích hợp buộc phải có sự thỏa hiệp. Model chuyên biệt đơn giản có thể đáp ứng một nhu cầu cụ thể phải nhường chỗ cho model trừu tượng hơn có thể xử lý mọi tình huống. Có lẽ một số công nghệ hoàn toàn khác có thể cung cấp một số tính năng rất dễ dàng, nhưng khó tích hợp. Có lẽ một nhóm nào đó rất khó hợp tác đến mức không có gì hoạt động tốt khi các nhóm khác cố gắng hợp tác với họ.

</template>
</Parallel>

<Parallel>
<template #en>

In many circumstances, integration provides no significant benefit. If two functional parts do not call upon each other's functionality, or require interactions between objects that are touched by both, or share data during their operations, then integration, even through a translation layer, may not be necessary. Just because features are related in a use case does not mean they must be integrated.

</template>
<template #vi>

Trong nhiều trường hợp, tích hợp không mang lại lợi ích đáng kể. Nếu hai phần chức năng không gọi chức năng của nhau, hoặc yêu cầu tương tác giữa các object được cả hai chạm vào, hoặc chia sẻ dữ liệu trong quá trình hoạt động, thì tích hợp, ngay cả qua một lớp dịch thuật, có thể không cần thiết. Chỉ vì các tính năng liên quan trong một use case không có nghĩa là chúng phải được tích hợp.

</template>
</Parallel>

<Parallel>
<template #en>

**Therefore:**

</template>
<template #vi>

**Do đó:**

</template>
</Parallel>

<Parallel>
<template #en>

Declare a BOUNDED CONTEXT to have no connection to the others at all, allowing developers to find simple, specialized solutions within this small scope.

</template>
<template #vi>

Khai báo một BOUNDED CONTEXT không có kết nối gì với những cái khác, cho phép các lập trình viên tìm kiếm các giải pháp đơn giản, chuyên biệt trong phạm vi nhỏ này.

</template>
</Parallel>

<Parallel>
<template #en>

The features can still be organized in middleware or the UI layer, but there will be no sharing of logic, and an absolute minimum of data transfer through translation layers-preferably none.

</template>
<template #vi>

Các tính năng vẫn có thể được tổ chức trong middleware hoặc lớp UI, nhưng sẽ không có sự chia sẻ logic, và tuyệt đối tối thiểu hóa việc truyền dữ liệu qua các lớp dịch thuật — tốt nhất là không có.

</template>
</Parallel>

<BiHeading anchor="separate-ways-s1" en="Example" vi="Ví dụ" />

<BiHeading anchor="separate-ways-s2" en="An Insurance Project Slims Down" vi="Một dự án bảo hiểm giảm gọn" />

<Parallel>
<template #en>

One project team had set out to develop new software for insurance claims that would integrate into one system everything a customer service agent or a claims adjuster needed. After a year of effort, team members were stuck. A combination of analysis paralysis and a major up-front investment in infrastructure had found them with nothing to show an increasingly impatient management. More seriously, the scope of what they were trying to do was overwhelming them.

</template>
<template #vi>

Một nhóm dự án đã bắt đầu phát triển phần mềm mới cho các yêu cầu bồi thường bảo hiểm, sẽ tích hợp vào một hệ thống duy nhất mọi thứ mà đại lý dịch vụ khách hàng hay nhân viên xử lý yêu cầu cần. Sau một năm nỗ lực, các thành viên nhóm bị mắc kẹt. Sự kết hợp của tê liệt phân tích và đầu tư lớn vào hạ tầng từ đầu đã khiến họ không có gì để trình bày với ban quản lý ngày càng mất kiên nhẫn. Nghiêm trọng hơn, phạm vi của những gì họ đang cố gắng thực hiện đã áp đảo họ.

</template>
</Parallel>

<Parallel>
<template #en>

A new project manager forced everyone into a room for a week to form a new plan. First they made lists of requirements and tried to estimate their difficulty and assign importance. They ruthlessly chopped the difficult and unimportant ones. Then they started to bring order to the remaining list. Many smart decisions were made in that room that week, but in the end, only one turned out to be important. At some point it was recognized that there were some features for which integration provided little added value. For example, adjusters needed access to some existing databases, and their current access was very inconvenient. But, although the users needed to have this data, none of the other features of the proposed software system would use it.

</template>
<template #vi>

Một quản lý dự án mới đã ép mọi người vào phòng trong một tuần để xây dựng kế hoạch mới. Đầu tiên họ lập danh sách các yêu cầu và cố gắng ước tính độ khó và gán tầm quan trọng. Họ không thương tiếc cắt bỏ những cái khó và không quan trọng. Sau đó họ bắt đầu sắp xếp danh sách còn lại. Nhiều quyết định thông minh đã được đưa ra trong phòng đó trong tuần đó, nhưng cuối cùng, chỉ có một điều hóa ra là quan trọng. Tại một thời điểm nào đó, người ta nhận ra rằng có một số tính năng mà việc tích hợp mang lại ít giá trị gia tăng. Ví dụ, các nhân viên xử lý cần truy cập vào một số cơ sở dữ liệu hiện có, và việc truy cập hiện tại của họ rất bất tiện. Nhưng mặc dù người dùng cần có dữ liệu này, không có tính năng nào khác của hệ thống phần mềm được đề xuất sẽ sử dụng nó.

</template>
</Parallel>

<Parallel>
<template #en>

Team members proposed various ways of providing easy access. In one case, a key report could be exported as HTML and placed on the intranet. In another case, adjusters could be provided with a specialized query written using a standard software package. All these functions could be integrated by organizing links on an intranet page or by placing buttons on the user's desktop.

</template>
<template #vi>

Các thành viên nhóm đề xuất nhiều cách để cung cấp quyền truy cập dễ dàng. Trong một trường hợp, một báo cáo chính có thể được xuất dưới dạng HTML và đặt trên mạng nội bộ. Trong một trường hợp khác, nhân viên xử lý có thể được cung cấp một truy vấn chuyên biệt được viết bằng một gói phần mềm chuẩn. Tất cả các chức năng này có thể được tích hợp bằng cách tổ chức các liên kết trên trang mạng nội bộ hoặc bằng cách đặt các nút trên màn hình của người dùng.

</template>
</Parallel>

<Parallel>
<template #en>

The team launched a set of small projects that attempted no more integration than launching from the same menu. Several valuable capabilities were delivered almost overnight. Dropping the baggage of these extraneous features left a distilled set of requirements that seemed for a while to give hope for delivery of the main application.

</template>
<template #vi>

Nhóm đã triển khai một loạt các dự án nhỏ không cố gắng tích hợp nhiều hơn việc khởi chạy từ cùng một menu. Một số năng lực có giá trị được cung cấp gần như ngay lập tức. Việc bỏ đi gánh nặng của những tính năng ngoại lai này để lại một tập yêu cầu được chưng cất có vẻ như trong một thời gian mang lại hy vọng về việc giao hàng ứng dụng chính.

</template>
</Parallel>

<Parallel>
<template #en>

It could have gone that way, but unfortunately the team slipped back into old habits. They paralyzed themselves again. In the end, their only legacy turned out to be those small applications that had gone their SEPARATE WAYS.

</template>
<template #vi>

Có thể nó đã diễn ra theo cách đó, nhưng tiếc là nhóm đã trở lại thói quen cũ. Họ lại tê liệt chính mình. Cuối cùng, di sản duy nhất của họ hóa ra là những ứng dụng nhỏ đã đi theo SEPARATE WAYS.

</template>
</Parallel>

<Parallel>
<template #en>

❊ ❊ ❊

</template>
<template #vi>

❊ ❊ ❊

</template>
</Parallel>

<Parallel>
<template #en>

Taking SEPARATE WAYS forecloses some options. Although continuous refactoring can eventually undo any decision, it is hard to merge models that have developed in complete isolation. If integration turns out to be needed after all, translation layers will be necessary and may be complex. Of course, this is something you will face anyway.

</template>
<template #vi>

Việc đi theo SEPARATE WAYS đóng lại một số lựa chọn. Mặc dù việc tái cấu trúc liên tục cuối cùng có thể hoàn tác bất kỳ quyết định nào, nhưng khó để hợp nhất các model đã phát triển trong sự cô lập hoàn toàn. Nếu tích hợp hóa ra là cần thiết sau tất cả, các lớp dịch thuật sẽ cần thiết và có thể phức tạp. Tất nhiên, đây là điều bạn sẽ phải đối mặt dù sao.

</template>
</Parallel>

<Parallel>
<template #en>

Now, turning back to more cooperative relationships, let's look at ways to scale up integration . . . .

</template>
<template #vi>

Bây giờ, quay lại các mối quan hệ hợp tác hơn, hãy xem xét các cách để mở rộng quy mô tích hợp...

</template>
</Parallel>

