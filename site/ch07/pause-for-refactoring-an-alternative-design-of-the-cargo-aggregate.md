---
title: "Pause for Refactoring: An Alternative Design of the Cargo AGGREGATE"
description: "Tạm dừng để tái cấu trúc: phương án thiết kế Aggregate khác"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Tạo đối tượng</span><span class=\"nav-en\">Object Creation</span></span>"
  link: "/ch07/object-creation"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Module trong mô hình vận tải</span><span class=\"nav-en\">MODULES in the Shipping Model</span></span>"
  link: "/ch07/modules-in-the-shipping-model"
---

<BiHeading anchor="pause-for-refactoring-an-alternative-design-of-the-cargo-aggregate" en="Pause for Refactoring: An Alternative Design of the Cargo AGGREGATE" vi="Tạm dừng để tái cấu trúc: phương án thiết kế Aggregate khác" />

<Parallel>
<template #en>

Modeling and design is not a constant forward process. It will grind to a halt unless there is frequent refactoring to take advantage of new insights to improve the model and the design.

</template>
<template #vi>

Mô hình hóa và thiết kế không phải là một quy trình tiến lên liên tục. Nó sẽ đình trệ trừ khi có việc tái cấu trúc (refactoring) thường xuyên để tận dụng các hiểu biết mới nhằm cải thiện model và thiết kế.

</template>
</Parallel>

<Parallel>
<template #en>

By now, there are a couple of cumbersome aspects to this design, although it does work and it does reflect the model. Problems that didn't seem important when starting the design are beginning to be annoying. Let's go back to one of them and, with the benefit of hindsight, stack the design deck in our favor.

</template>
<template #vi>

Đến đây, thiết kế này có một vài khía cạnh cồng kềnh, dù nó hoạt động được và có phản ánh model. Những vấn đề trông không quan trọng lúc bắt đầu thiết kế đang bắt đầu gây phiền toái. Hãy quay lại một trong số đó và, nhờ nhìn lại, xây dựng thiết kế thuận lợi hơn cho chúng ta.

</template>
</Parallel>

<Parallel>
<template #en>

The need to update Delivery History when adding a Handling Event gets the Cargo AGGREGATE involved in the transaction. If some other user was modifying Cargo at the same time, the Handling Event transaction could fail or be delayed. Entering a Handling Event is an operational activity that needs to be quick and simple, so an important application requirement is the ability to enter Handling Events without contention. This pushes us to consider a different design.

</template>
<template #vi>

Việc cần cập nhật Delivery History khi thêm một Handling Event khiến AGGREGATE của Cargo bị kéo vào giao dịch. Nếu một người dùng khác đang sửa Cargo cùng lúc, giao dịch của Handling Event có thể thất bại hoặc bị trễ. Nhập Handling Event là một hoạt động vận hành cần nhanh và đơn giản, vì vậy một yêu cầu ứng dụng quan trọng là khả năng nhập Handling Event mà không xảy ra tranh chấp. Điều này thúc đẩy chúng ta xem xét một thiết kế khác.

</template>
</Parallel>

<Parallel>
<template #en>

Replacing the Delivery History's collection of Handling Events with a query would allow Handling Events to be added without raising any integrity issues outside its own AGGREGATE. This change would enable such transactions to complete without interference. If there are a lot of Handling Events being entered and relatively few queries, this design is more efficient. In fact, if a relational database is the underlying technology, a query was probably being used under the covers anyway to emulate the collection. Using a query rather than a collection would also reduce the difficulty of maintaining consistency in the cyclical reference between Cargo andHandling Event.

</template>
<template #vi>

Thay thế collection Handling Event của Delivery History bằng một truy vấn sẽ cho phép thêm Handling Event mà không gây bất kỳ vấn đề toàn vẹn nào bên ngoài AGGREGATE riêng của nó. Thay đổi này sẽ cho phép các giao dịch như vậy hoàn thành mà không bị cản trở. Nếu có nhiều Handling Event được nhập và tương đối ít truy vấn, thiết kế này hiệu quả hơn. Thực ra, nếu công nghệ nền là cơ sở dữ liệu quan hệ, có lẽ truy vấn đã được dùng ngầm để mô phỏng collection. Dùng truy vấn thay vì collection cũng giúp giảm khó khăn trong việc duy trì tính nhất quán trong tham chiếu vòng giữa Cargo và Handling Event.

</template>
</Parallel>

<Parallel>
<template #en>

To take responsibility for the queries, we'll add a REPOSITORY for Handling Events. The Handling Event Repository will support a query for the Events related to a certain Cargo. In addition, the REPOSITORY can provide queries optimized to answer specific questions efficiently. For example, if a frequent access path is the Delivery History

</template>
<template #vi>

Để đảm nhận trách nhiệm cho các truy vấn, chúng ta sẽ thêm một REPOSITORY cho Handling Event. Handling Event Repository sẽ hỗ trợ truy vấn các sự kiện liên quan đến một Cargo nhất định. Ngoài ra, REPOSITORY có thể cung cấp các truy vấn được tối ưu hóa để trả lời các câu hỏi cụ thể một cách hiệu quả. Ví dụ, nếu đường truy cập thường xuyên là Delivery History

</template>
</Parallel>

<BiHeading anchor="pause-for-refactoring-an-alternative-design-of-the-cargo-aggregate-s1" en="Handling Event Repository" vi="Handling Event Repository" />

<img class="fig-inline" src="/figs/ch07/misc-027.png" alt="illustration" />

<Parallel>
<template #en>

finding the last reported load or unload, in order to infer the current status of the Cargo, a query could be devised to return just that relevant Handling Event. And if we wanted a query to find all Cargoes loaded on a particular Carrier Movement, we could easily add it.

</template>
<template #vi>

tìm lần xếp hoặc dỡ hàng được báo cáo gần nhất để suy ra trạng thái hiện tại của Cargo, có thể thiết kế một truy vấn chỉ trả về Handling Event liên quan đó. Và nếu muốn một truy vấn tìm tất cả Cargo đã xếp lên một Carrier Movement cụ thể, chúng ta có thể dễ dàng thêm nó.

</template>
</Parallel>

<Parallel>
<template #en>

This leaves the Delivery History with no persistent state. At this point, there is no real need to keep it around. We could derive Delivery History itself whenever it is needed to answer some question. We can derive this object because, although the ENTITY will be repeatedly recreated, the association with the same Cargo object maintains the thread of continuity between incarnations.

</template>
<template #vi>

Điều này khiến Delivery History không còn trạng thái cần lưu trữ. Lúc này, thực sự không cần thiết phải giữ nó nữa. Chúng ta có thể dẫn xuất Delivery History bất cứ khi nào cần để trả lời câu hỏi nào đó. Chúng ta có thể dẫn xuất đối tượng này vì, dù entity sẽ được tạo lại nhiều lần, quan hệ với cùng một đối tượng Cargo vẫn duy trì mạch liên tục giữa các lần.

</template>
</Parallel>

<Parallel>
<template #en>

The circular reference is no longer tricky to create and maintain. The Cargo Factory will be simplified to no longer attach an empty Delivery History to new instances. Database space can be reduced slightly, and the actual number of persistent objects might be reduced considerably, which is a limited resource in some object databases. If the common usage pattern is that the user seldom queries for the status of a Cargo until it arrives, then a lot of unneeded work will be avoided altogether.

</template>
<template #vi>

Tham chiếu vòng không còn phức tạp để tạo và duy trì nữa. Cargo Factory sẽ được đơn giản hóa, không cần gắn Delivery History trống vào các instance mới. Dung lượng cơ sở dữ liệu có thể giảm nhẹ, và số lượng đối tượng được lưu trữ thực tế có thể giảm đáng kể — đây là tài nguyên hạn chế trong một số cơ sở dữ liệu hướng đối tượng. Nếu kiểu sử dụng thông thường là người dùng hiếm khi truy vấn trạng thái của Cargo cho đến khi nó đến nơi, thì nhiều công việc không cần thiết sẽ được tránh hoàn toàn.

</template>
</Parallel>

<Parallel>
<template #en>

On the other hand, if we are using an object database, traversing an association or an explicit collection is probably much faster than a REPOSITORY query. If the access pattern includes frequent listing of the full history, rather than the occasional targeted query of last position, the performance trade-off might favor the explicit collection. And remember that the added feature ("What is on this Carrier Movement?") hasn't been requested yet, and may never be, so we don't want to pay much for that option.

</template>
<template #vi>

Mặt khác, nếu dùng cơ sở dữ liệu hướng đối tượng, duyệt qua một quan hệ kết hợp hoặc collection tường minh có lẽ nhanh hơn nhiều so với truy vấn REPOSITORY. Nếu kiểu truy cập bao gồm liệt kê đầy đủ lịch sử thường xuyên, thay vì truy vấn đến vị trí cuối cùng thỉnh thoảng, đánh đổi hiệu suất có thể nghiêng về collection tường minh. Và hãy nhớ rằng tính năng bổ sung ("Có gì trên Carrier Movement này?") chưa được yêu cầu và có thể không bao giờ được yêu cầu, vì vậy chúng ta không muốn trả giá nhiều cho lựa chọn đó.

</template>
</Parallel>

<Parallel>
<template #en>

These kinds of alternatives and design trade-offs are everywhere, and I could come up with lots of examples just in this little simplified system. But the important point is that these are degrees of freedom within the same model. By modeling VALUES, ENTITIES, and their AGGREGATES as we have, we have reduced the impact of such design changes. For example, in this case all changes are encapsulated within the Cargo's AGGREGATE boundary. It also required the addition of the Handling Event Repository, but it did not call for any redesign of the Handling Event itself (although some implementation changes might be involved, depending on the details of the REPOSITORY framework).

</template>
<template #vi>

Những loại lựa chọn thay thế và đánh đổi thiết kế như vậy xuất hiện ở khắp nơi, và tôi có thể đưa ra rất nhiều ví dụ chỉ trong hệ thống nhỏ đơn giản này. Nhưng điểm quan trọng là những điều này là các bậc tự do trong cùng một model. Bằng cách mô hình hóa các VALUE, ENTITY và các AGGREGATE của chúng như chúng ta đã làm, chúng ta đã giảm bớt tác động của những thay đổi thiết kế như vậy. Ví dụ, trong trường hợp này tất cả các thay đổi đều được đóng gói trong ranh giới AGGREGATE của Cargo. Nó cũng yêu cầu thêm Handling Event Repository, nhưng không đòi hỏi bất kỳ thiết kế lại nào của chính Handling Event (mặc dù một số thay đổi cài đặt có thể liên quan, tùy thuộc vào chi tiết của framework REPOSITORY).

</template>
</Parallel>
