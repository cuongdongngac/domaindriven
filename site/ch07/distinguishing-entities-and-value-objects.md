---
title: "Distinguishing ENTITIES and VALUE OBJECTS"
description: "Phân biệt Entity và Value Object"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Cô lập tầng miền: giới thiệu các application</span><span class=\"nav-en\">Isolating the Domain: Introducing the Applications</span></span>"
  link: "/ch07/isolating-the-domain-introducing-the-applications"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Thiết kế quan hệ kết hợp trong miền vận tải</span><span class=\"nav-en\">Designing Associations in the Shipping Domain</span></span>"
  link: "/ch07/designing-associations-in-the-shipping-domain"
---

<BiHeading anchor="distinguishing-entities-and-value-objects" en="Distinguishing ENTITIES and VALUE OBJECTS" vi="Phân biệt Entity và Value Object" />

<Parallel>
<template #en>

Considering each object in turn, we'll look for identity that must be tracked or a basic value that is represented. First we'll go through the clear-cut cases and then consider the more ambiguous ones.

</template>
<template #vi>

Xét lần lượt từng đối tượng, chúng ta sẽ tìm kiếm danh tính cần được theo dõi hoặc giá trị cơ bản được biểu diễn. Trước tiên hãy đi qua các trường hợp rõ ràng, sau đó xem xét những trường hợp mơ hồ hơn.

</template>
</Parallel>

<BiHeading anchor="distinguishing-entities-and-value-objects-s1" en="Customer" vi="Customer" />

<Parallel>
<template #en>

Let's start with an easy one. A Customer object represents a person or a company, an entity in the usual sense of the word. The Customer object clearly has identity that matters to the user, so it is an ENTITY in the model. How to track it? Tax ID might be appropriate in some cases, but an international company could not use that. This question calls for consultation with a domain expert. We discuss the problem with a businessperson in the shipping company, and we discover that the company already has a customer database in which each Customer is assigned an ID number at first sales contact. This ID is already used throughout the company; using the number in our software will establish continuity of identity between those systems. It will initially be a manual entry.

</template>
<template #vi>

Hãy bắt đầu với trường hợp đơn giản. Đối tượng Customer biểu diễn một người hoặc một công ty — một thực thể theo nghĩa thông thường của từ. Customer rõ ràng có danh tính quan trọng với người dùng, vì vậy nó là một entity (ENTITY) trong model. Làm thế nào để theo dõi? Mã số thuế có thể phù hợp trong một số trường hợp, nhưng một công ty quốc tế không thể dùng được. Câu hỏi này đòi hỏi phải tham khảo ý kiến chuyên gia domain. Chúng ta thảo luận vấn đề với một nhân viên kinh doanh của công ty vận tải, và phát hiện rằng công ty đã có một cơ sở dữ liệu khách hàng trong đó mỗi Customer được gán một mã số ngay từ lần liên hệ bán hàng đầu tiên. ID này đã được dùng trên toàn công ty; sử dụng mã số đó trong phần mềm của chúng ta sẽ thiết lập tính liên tục về danh tính giữa các hệ thống. Ban đầu sẽ nhập thủ công.

</template>
</Parallel>

<BiHeading anchor="distinguishing-entities-and-value-objects-s2" en="Cargo" vi="Cargo" />

<Parallel>
<template #en>

Two identical crates must be distinguishable, so Cargo objects are ENTITIES. In practice, all shipping companies assign tracking IDs to each piece of cargo. This ID will be automatically generated, visible to the user, and in this case, probably conveyed to the customer at booking time.

</template>
<template #vi>

Hai kiện hàng giống hệt nhau vẫn phải phân biệt được, vì vậy các đối tượng Cargo là entity (ENTITY). Trong thực tế, mọi công ty vận tải đều gán mã theo dõi cho từng kiện hàng. ID này sẽ được sinh tự động, hiển thị với người dùng, và trong trường hợp này, có thể được thông báo cho khách hàng ngay khi đặt chỗ.

</template>
</Parallel>

<BiHeading anchor="distinguishing-entities-and-value-objects-s3" en="Handling Event and Carrier Movement" vi="Handling Event and Carrier Movement" />

<Parallel>
<template #en>

We care about such individual incidents because they allow us to keep track of what is going on. They reflect real-world events, which are not usually interchangeable, so they are ENTITIES. Each Carrier Movement will be identified by a code obtained from a shipping schedule.

</template>
<template #vi>

Chúng ta quan tâm đến từng sự kiện riêng lẻ vì chúng giúp chúng ta theo dõi những gì đang diễn ra. Chúng phản ánh các sự kiện thế giới thực vốn không thể hoán đổi cho nhau, vì vậy chúng là entity (ENTITY). Mỗi Carrier Movement sẽ được nhận dạng bằng một mã lấy từ lịch trình vận chuyển.

</template>
</Parallel>

<Parallel>
<template #en>

Another discussion with a domain expert reveals that Handling Events can be uniquely identified by the combination of Cargo ID, completion time, and type. For example, the same Cargo cannot be both loaded and unloaded at the same time.

</template>
<template #vi>

Thảo luận thêm với chuyên gia domain cho thấy Handling Event có thể được nhận dạng duy nhất bằng sự kết hợp của Cargo ID, thời gian hoàn thành và loại sự kiện. Ví dụ, cùng một Cargo không thể vừa được xếp lên vừa được dỡ xuống tại cùng một thời điểm.

</template>
</Parallel>

<BiHeading anchor="distinguishing-entities-and-value-objects-s4" en="Location" vi="Location" />

<Parallel>
<template #en>

Two places with the same name are not the same. Latitude and longitude could provide a unique key, but probably not a very practical one, since those measurements are not of interest to most purposes of this system, and they would be fairly complicated. More likely, the Location will be part of a geographical model of some kind that will relate places according to shipping lanes and other domain-specific concerns. So an arbitrary, internal, automatically generated identifier will suffice.

</template>
<template #vi>

Hai địa điểm cùng tên không phải là một. Vĩ độ và kinh độ có thể cung cấp khóa duy nhất, nhưng có lẽ không thực tế lắm, vì những số liệu đó không phải là mối quan tâm của hầu hết mục đích trong hệ thống này, và chúng khá phức tạp. Nhiều khả năng Location sẽ là một phần của mô hình địa lý nào đó liên hệ các địa điểm theo tuyến đường vận chuyển và các mối quan tâm đặc thù của domain. Vì vậy, một mã định danh tùy ý, nội bộ, được sinh tự động là đủ.

</template>
</Parallel>

<BiHeading anchor="distinguishing-entities-and-value-objects-s5" en="Delivery History" vi="Delivery History" />

<Parallel>
<template #en>

This is a tricky one. Delivery Histories are not interchangeable, so they are ENTITIES. But a Delivery History has a one-to-one relationship with its Cargo, so it doesn't really have an identity of its own. Its identity is borrowed from the Cargo that owns it. This will become clearer when we model the AGGREGATES.

</template>
<template #vi>

Đây là trường hợp phức tạp. Các Delivery History không thể hoán đổi cho nhau, vì vậy chúng là entity (ENTITY). Nhưng Delivery History có quan hệ một-một với Cargo của nó, nên thực ra nó không có danh tính riêng. Danh tính của nó được "mượn" từ Cargo sở hữu nó. Điều này sẽ rõ hơn khi chúng ta mô hình hóa các aggregate (AGGREGATE).

</template>
</Parallel>

<BiHeading anchor="distinguishing-entities-and-value-objects-s6" en="Delivery Specification" vi="Delivery Specification" />

<Parallel>
<template #en>

Although it represents the goal of a Cargo, this abstraction does not depend on Cargo. It really expresses a hypothetical state of some Delivery History. We hope that the Delivery History attached to our Cargo will eventually satisfy the Delivery Specification attached to our Cargo. If we had two Cargoes going to the same place, they could share the same Delivery Specification, but they could not share the same Delivery History, even though the histories start out the same (empty). Delivery Specifications are VALUE OBJECTS.

</template>
<template #vi>

Mặc dù Delivery Specification biểu diễn mục tiêu của một Cargo, nhưng sự trừu tượng hóa này không phụ thuộc vào Cargo. Thực ra nó diễn đạt một trạng thái giả định của một Delivery History nào đó. Chúng ta hy vọng rằng Delivery History gắn với Cargo của chúng ta cuối cùng sẽ thỏa mãn Delivery Specification gắn với Cargo đó. Nếu có hai Cargo đến cùng một nơi, chúng có thể dùng chung một Delivery Specification, nhưng không thể dùng chung một Delivery History, dù các lịch sử ban đầu giống nhau (đều trống). Delivery Specification là value object (VALUE OBJECT).

</template>
</Parallel>

<BiHeading anchor="distinguishing-entities-and-value-objects-s7" en="Role and Other Attributes" vi="Role and Other Attributes" />

<Parallel>
<template #en>

Role says something about the association it qualifies, but it has no history or continuity. It is a VALUE OBJECT, and it could be shared among different Cargo/Customer associations.

</template>
<template #vi>

Role mô tả quan hệ kết hợp mà nó xác định, nhưng không có lịch sử hay tính liên tục. Nó là một value object (VALUE OBJECT) và có thể được dùng chung giữa các quan hệ kết hợp Cargo/Customer khác nhau.

</template>
</Parallel>

<Parallel>
<template #en>

Other attributes such as time stamps or names are VALUE OBJECTS.

</template>
<template #vi>

Các thuộc tính khác như dấu thời gian hoặc tên đều là value object (VALUE OBJECT).

</template>
</Parallel>
