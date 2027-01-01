---
title: "COMPOSITE"
description: "Composite"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Strategy (a.k.a. Policy)</span><span class=\"nav-en\">STRATEGY (A.K.A. POLICY)</span></span>"
  link: "/ch12/strategy-a-k-a-policy"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Vì sao không dùng Flyweight?</span><span class=\"nav-en\">Why Not FLYWEIGHT?</span></span>"
  link: "/ch12/why-not-flyweight"
---

<BiHeading anchor="composite" en="COMPOSITE" vi="Composite" />

<img class="fig-inline" src="/figs/ch12/misc-057.png" alt="illustration" />

<Parallel>
<template #en>

Compose objects into tree structures to represent part-whole hierarchies. COMPOSITE lets clients treat individual objects and compositions of objects uniformly. [Gamma et al. 1995]

</template>
<template #vi>

Ghép các object thành cấu trúc cây để biểu diễn các hệ thống phân cấp toàn-phần. COMPOSITE cho phép client xử lý đồng nhất object riêng lẻ và tổ hợp của nhiều object. [Gamma và cộng sự 1995]

</template>
</Parallel>

<Parallel>
<template #en>

We often encounter, while modeling complex domains, an important object that is composed of parts, which are themselves made up of parts, which are made up of parts-occasionally even nesting to arbitrary depth. In some domains, each of these levels is conceptually distinct, but in other cases, there is a sense in which the parts are the same kind of thing as the whole, only smaller.

</template>
<template #vi>

Khi mô hình hóa các domain phức tạp, ta thường gặp một object quan trọng được cấu thành từ các phần, mà các phần đó lại gồm các phần nhỏ hơn, rồi lại gồm các phần nữa — thỉnh thoảng thậm chí lồng nhau đến độ sâu tùy ý. Ở một số domain, mỗi tầng như vậy khác biệt về khái niệm; nhưng có những trường hợp các phần về bản chất là cùng loại thứ với tổng thể, chỉ là nhỏ hơn.

</template>
</Parallel>

<Parallel>
<template #en>

When the relatedness of nested containers is not reflected in the model, common behavior has to be duplicated at each level of the hierarchy, and nesting is rigid (for example, containers can't usually contain other containers at their own level, and the number of levels is fixed). Clients must deal with different levels of the hierarchy through different interfaces, even though there may be no conceptual difference they care about. Recursion through the hierarchy to produce aggregated information is very complicated.

</template>
<template #vi>

Khi mối quan hệ họ hàng của các container lồng nhau không được phản ánh trong model, hành vi chung phải bị nhân bản ở từng cấp của hệ thống phân cấp, và việc lồng nhau trở nên cứng nhắc (chẳng hạn container thường không thể chứa container khác cùng cấp, và số cấp bị cố định). Client phải xử lý các cấp khác nhau của phân cấp qua các interface khác nhau, dù có thể chẳng có khác biệt khái niệm nào mà họ quan tâm. Việc đi đệ quy qua phân cấp để tổng hợp thông tin trở nên rất phức tạp.

</template>
</Parallel>

<Parallel>
<template #en>

When applying any design pattern in the domain, the first concern should be whether the pattern idea really is a good fit for the domain concept. It might be convenient to move recursively through some associated objects, but is there a true whole-part hierarchy? Have you found an abstraction under which all the parts truly are the same conceptual type? If you have, COMPOSITE will make those aspects of the model clearer, while allowing you to tap into the carefully thought-out design and implementation considerations of the design pattern.

</template>
<template #vi>

Khi áp dụng bất kỳ design pattern nào vào domain, mối quan tâm đầu tiên phải là liệu ý tưởng pattern có thực sự khớp với khái niệm domain hay không. Việc đi đệ quy qua một số object liên quan có thể tiện đấy, nhưng có thật sự tồn tại một hệ thống toàn-phần không? Bạn đã tìm được một trừu tượng mà dưới đó mọi phần thực sự cùng một loại khái niệm chưa? Nếu có, COMPOSITE sẽ làm những khía cạnh đó của model sáng rõ hơn, đồng thời cho phép bạn tận dụng các cân nhắc thiết kế và cài đặt đã được suy nghĩ kỹ của design pattern.

</template>
</Parallel>

<Parallel>
<template #en>

**Therefore:**

</template>
<template #vi>

**Vậy nên:**

</template>
</Parallel>

<Parallel>
<template #en>

Define an abstract type that encompasses all members of the COMPOSITE. Methods that return information are implemented on containers to return aggregated information about their contents. "Leaf" nodes implement those methods based on their own values. Clients deal with the abstract type and have no need to distinguish leaves from containers.

</template>
<template #vi>

Định nghĩa một kiểu trừu tượng bao trọn mọi thành viên của COMPOSITE. Các method trả về thông tin được cài đặt trên container để trả về thông tin tổng hợp về nội dung của chúng. Các node "lá" cài đặt các method đó dựa trên giá trị của chính mình. Client chỉ làm việc với kiểu trừu tượng và không cần phân biệt lá với container.

</template>
</Parallel>

<Parallel>
<template #en>

This is a relatively obvious pattern on the structural level, but designers often do not push themselves to flesh out the operational level of the pattern. The COMPOSITE offers the same behavior at every structural level, and meaningful questions can be asked of small or large parts that transparently reflect their makeup. That rigorous symmetry is the key to the power of the pattern.

</template>
<template #vi>

Đây là một pattern khá hiển nhiên ở mức cấu trúc, nhưng các nhà thiết kế thường không tự ép mình triển khai trọn mức vận hành của pattern. COMPOSITE cung cấp cùng một hành vi ở mọi cấp cấu trúc, và những câu hỏi có ý nghĩa có thể được đặt ra cho phần nhỏ hay phần lớn, phản ánh minh bạch thành phần cấu tạo của chúng. Tính đối xứng chặt chẽ đó chính là chìa khóa cho sức mạnh của pattern.

</template>
</Parallel>

<BiHeading anchor="composite-s1" en="Example" vi="Ví dụ" />

<BiHeading anchor="composite-s2" en="Shipment Routes Made of Routes" vi="Lộ trình vận chuyển dựng từ các lộ trình" />

<Parallel>
<template #en>

A complete cargo shipment route is complicated. First the container must be trucked to a railhead, then carried to a port, then transported on a ship to another port, possibly transferred to other ships, and finally transported by ground on the other end.

</template>
<template #vi>

Một lộ trình vận chuyển container trọn vẹn rất phức tạp. Trước tiên container phải được chở bằng xe tải đến ga đường sắt, rồi được chuyên chở tới một cảng, sau đó vận chuyển bằng tàu sang cảng khác, có thể chuyển sang tàu khác nữa, và cuối cùng được vận chuyển bằng đường bộ ở đầu bên kia.

</template>
</Parallel>

<Parallel>
<template #en>

<FigRef figs="12.3">Figure 12.3</FigRef> A schematic of a "route" made up of "legs"

</template>
<template #vi>

<FigRef figs="12.3">Hình 12.3</FigRef> Sơ đồ nguyên tắc của một "lộ trình" ghép từ các "chặng"

</template>
</Parallel>

<figure id="fig-12-3" data-figs="12.3">
  <img src="/figs/ch12/fig-12-3.png" alt="Fig. 12.3" />
  <figcaption><strong>Fig. 12.3</strong> A schematic of a "route" made up of "legs"<br><strong>Hình 12.3</strong> Sơ đồ nguyên tắc của một "lộ trình" ghép từ các "chặng"</figcaption>
</figure>

<Parallel>
<template #en>

An application development team has created an object model to express these arbitrarily long strings of legs that assemble into a route.

</template>
<template #vi>

Một nhóm phát triển ứng dụng đã tạo một object model để diễn đạt những chuỗi chặng dài tùy ý ghép thành lộ trình như thế.

</template>
</Parallel>

<figure id="fig-12-4" data-figs="12.4">
  <img src="/figs/ch12/fig-12-4.png" alt="Fig. 12.4" />
  <figcaption><strong>Fig. 12.4</strong> A class diagram of a Route made up of Legs<br><strong>Hình 12.4</strong> Sơ đồ lớp của Route ghép từ các Leg</figcaption>
</figure>

<Parallel>
<template #en>

Using this model, the developers are able to create Route objects based on booking requests. They are able to process the Legs into the operational plan for the step-by-step handling of the cargo. Then they discover something.

</template>
<template #vi>

Với model này, các nhà phát triển có thể tạo các object Route từ các yêu cầu đặt chỗ. Họ có thể xử lý các Leg thành kế hoạch vận hành từng bước cho việc bốc dỡ cargo. Rồi họ phát hiện ra một điều.

</template>
</Parallel>

<Parallel>
<template #en>

The developers had always thought of a route as an arbitrary, undifferentiated string of legs.

</template>
<template #vi>

Từ trước đến giờ các nhà phát triển vẫn nghĩ lộ trình là một chuỗi chặng tùy ý, không phân biệt.

</template>
</Parallel>

<figure id="fig-12-5" data-figs="12.5">
  <img src="/figs/ch12/fig-12-5.png" alt="Fig. 12.5" />
  <figcaption><strong>Fig. 12.5</strong> The developers' conception of a route<br><strong>Hình 12.5</strong> Quan niệm về lộ trình của các nhà phát triển</figcaption>
</figure>

<Parallel>
<template #en>

It turns out the domain experts see the route as a sequence of five logical segments.

</template>
<template #vi>

Hóa ra các chuyên gia domain nhìn lộ trình như một chuỗi gồm năm đoạn logic.

</template>
</Parallel>

<figure id="fig-12-6" data-figs="12.6">
  <img src="/figs/ch12/fig-12-6.png" alt="Fig. 12.6" />
  <figcaption><strong>Fig. 12.6</strong> The business experts' conception of a route<br><strong>Hình 12.6</strong> Quan niệm về lộ trình của các chuyên gia nghiệp vụ</figcaption>
</figure>

<Parallel>
<template #en>

Among other things, these subroutes may be planned at different times by different people, so they have to be viewed as distinct. And on closer inspection, the "door legs" are quite different from the other legs, involving locally hired trucks or even customer haulage, in contrast to the elaborately scheduled rail and ship transports.

</template>
<template #vi>

Trong những hệ quả khác, các đoạn lộ trình con này có thể được lập kế hoạch vào những thời điểm khác nhau bởi những người khác nhau, nên chúng phải được xem là tách biệt. Và nhìn kỹ hơn, các "door leg" khá khác các chặng còn lại: chúng liên quan tới xe tải thuê tại địa phương hoặc thậm chí khách tự kéo hàng, trái với các chặng đường sắt và tàu biển được lên lịch công phu.

</template>
</Parallel>

<Parallel>
<template #en>

<FigRef figs="12.7">Figure 12.7</FigRef> The elaborated class diagram of Route

</template>
<template #vi>

<FigRef figs="12.7">Hình 12.7</FigRef> Sơ đồ lớp hoàn chỉnh của Route

</template>
</Parallel>

<Parallel>
<template #en>

An object model reflecting all these distinctions starts to get complicated.

</template>
<template #vi>

Một object model phản ánh hết các sự phân biệt này bắt đầu trở nên phức tạp.

</template>
</Parallel>

<figure id="fig-12-7" data-figs="12.7">
  <img src="/figs/ch12/fig-12-7.png" alt="Fig. 12.7" />
  <figcaption><strong>Fig. 12.7</strong> The elaborated class diagram of Route<br><strong>Hình 12.7</strong> Sơ đồ lớp hoàn chỉnh của Route</figcaption>
</figure>

<Parallel>
<template #en>

Structurally the model isn't so bad, but the uniformity of processing the operational plan is lost, so the code, or even a description of behavior, becomes much more complicated. Other complications begin to surface, too. Any traversal of a route involves multiple collections of different types of objects.

</template>
<template #vi>

Về cấu trúc, model không tệ lắm, nhưng tính đồng nhất khi xử lý kế hoạch vận hành bị mất, nên code, hoặc ngay cả phần mô tả hành vi, trở nên phức tạp hơn nhiều. Các rắc rối khác cũng bắt đầu lộ diện. Bất kỳ lần duyệt qua một lộ trình nào cũng kéo theo nhiều tập hợp các object thuộc các kiểu khác nhau.

</template>
</Parallel>

<Parallel>
<template #en>

Enter COMPOSITE. It would be nice, for certain clients, to treat the different levels in this construct uniformly, as routes made up of routes. Conceptually this view is sound. Every level of Route is a movement of a container from one point to another, all the way down to an individual leg. (See Figure 12.8.)

</template>
<template #vi>

COMPOSITE xuất hiện. Với một số client, sẽ rất tiện nếu xử lý đồng nhất các cấp khác nhau trong cấu trúc này, như những lộ trình ghép từ các lộ trình. Về khái niệm, cách nhìn này lành mạnh. Mỗi cấp của Route đều là một sự dịch chuyển container từ điểm này sang điểm kia, cho tới tận từng chặng đơn lẻ. (Xem Hình 12.8.)

</template>
</Parallel>

<Parallel>
<template #en>

Now, the static class diagram does not tell us as much about how door legs and other segments fit together as the previous one did. But the model is more than a static class diagram. We'll convey assembly information through other diagrams (see Figure 12.9) and through the (now much simpler) code. This model captures the deep relatedness of all these different kinds of "Route." Generating the operational plan is simple again, as are other route-traversing operations.

</template>
<template #vi>

Giờ thì sơ đồ lớp tĩnh không nói cho ta nhiều về cách door leg và các đoạn khác ghép lại với nhau bằng sơ đồ trước. Nhưng model là nhiều hơn một sơ đồ lớp tĩnh. Ta sẽ truyền thông tin ghép nối qua các sơ đồ khác (xem Hình 12.9) và qua code (giờ đã đơn giản hơn nhiều). Model này ghi nhận mối quan hệ sâu giữa các loại "Route" khác nhau kia. Việc sinh kế hoạch vận hành lại trở nên đơn giản, như các thao tác khác đi dọc lộ trình.

</template>
</Parallel>

<img class="fig-inline" src="/figs/ch12/misc-058.png" alt="illustration" />

<Parallel>
<template #en>

With a route made of other routes, pieced together end to end to get from one place to another, you can have route implementations of varying detail. You can chop off the end of a route and splice on a new ending, you can have arbitrary nesting of detail, and you can exploit all sorts of possibly useful options.

</template>
<template #vi>

Với một lộ trình ghép từ các lộ trình khác, nối đầu-cuối để đi từ nơi này tới nơi kia, bạn có thể có các cài đặt lộ trình với mức chi tiết khác nhau. Bạn có thể cắt bỏ phần cuối của một lộ trình rồi nối một đoạn kết mới, có thể lồng chi tiết tùy ý, và khai thác đủ thứ lựa chọn có thể hữu ích.

</template>
</Parallel>

<Parallel>
<template #en>

Of course, we don't yet need such options. And before we needed those route segments and distinct door legs, we were doing just fine without COMPOSITE. A design pattern should be applied only when it is needed.

</template>
<template #vi>

Tất nhiên, ta chưa cần đến những lựa chọn như vậy. Và trước khi cần đến các đoạn lộ trình và các door leg phân biệt, ta vẫn làm tốt mà không cần COMPOSITE. Chỉ nên áp dụng một design pattern khi thực sự cần nó.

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

