---
title: "Knowledge-Rich Design"
description: "Thiết kế giàu tri thức"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Học tập liên tục</span><span class=\"nav-en\">Continuous Learning</span></span>"
  link: "/ch01/continuous-learning"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Mô hình sâu</span><span class=\"nav-en\">Deep Models</span></span>"
  link: "/ch01/deep-models"
---

<BiHeading anchor="knowledge-rich-design" en="Knowledge-Rich Design" vi="Thiết kế giàu tri thức" />

<Parallel>
<template #en>

The kind of knowledge captured in a model such as the PCB example goes beyond "find the nouns." Business activities and rules are as central to a domain as are the entities involved; any domain will have various categories of concepts. Knowledge crunching yields models that reflect this kind of insight. In parallel with model changes, developers refactor the implementation to express the model, giving the application use of that knowledge.

</template>
<template #vi>

Loại tri thức được chụp giữ trong một model như ví dụ PCB vượt ra ngoài kiểu "tìm các danh từ". Hoạt động và quy tắc nghiệp vụ cũng trung tâm đối với domain y như các entity tham gia; domain nào cũng chứa nhiều loại khái niệm. Chắt lọc tri thức cho ra những model phản chiếu kiểu ánh sáng này. Song song với các thay đổi model, lập trình viên tái cấu trúc phần cài đặt để diễn đạt model, trao cho application quyền sử dụng khoản tri thức ấy.

</template>
</Parallel>

<Parallel>
<template #en>

It is with this move beyond entities and values that knowledge crunching can get intense, because there may be actual inconsistency among business rules. Domain experts are usually not aware of how complex their mental processes are as, in the course of their work, they navigate all these rules, reconcile contradictions, and fill in gaps with common sense. Software can't do this. It is through knowledge crunching in close collaboration with software experts that the rules are clarified, fleshed out, reconciled, or placed out of scope.

</template>
<template #vi>

Chính bước vượt ra ngoài entity và value này khiến việc chắt lọc tri thức có thể trở nên căng, vì giữa các quy tắc nghiệp vụ có thể có mâu thuẫn thật. Chuyên gia domain thường không ý thức được quy trình tư duy của mình phức tạp ra sao khi, trong công việc, họ luồn lách qua cả mớ quy tắc ấy, hòa giải mâu thuẫn và lấp khoảng trống bằng lẽ thường. Phần mềm không làm được điều đó. Chỉ qua chắt lọc tri thức trong cộng tác sát sao với người làm phần mềm, các quy tắc mới được làm rõ, làm đầy, hòa giải, hoặc bị tách ra ngoài phạm vi.

</template>
</Parallel>

<BiHeading anchor="knowledge-rich-design-s1" en="Example" vi="Ví dụ" />

<BiHeading anchor="knowledge-rich-design-s2" en="Extracting a Hidden Concept" vi="Trích xuất một khái niệm đang bị ẩn" />

<Parallel>
<template #en>

Let's start with a very simple domain model that could be the basis of an application for booking cargos onto a voyage of a ship.

</template>
<template #vi>

Hãy bắt đầu từ một domain model rất đơn giản, có thể làm nền cho một application đặt container lên một chuyến tàu.

</template>
</Parallel>

<figure id="fig-1-8" data-figs="1.8">
  <img src="/figs/ch01/fig-1-8.png" alt="Fig. 1.8" />
  <figcaption><strong>Fig. 1.8</strong> <br><strong>Hình 1.8</strong></figcaption>
</figure>

<Parallel>
<template #en>

We can state that the booking application's responsibility is to associate each Cargo with a Voyage, recording and tracking that relationship. So far so good. Somewhere in the application code there could be a method like this:

</template>
<template #vi>

Có thể phát biểu rằng trách nhiệm của application đặt chỗ là gắn mỗi Cargo với một Voyage, ghi lại và theo dõi quan hệ ấy. Tới đây vẫn ổn. Nào đó trong code của application có thể có một phương thức như thế này:

</template>
</Parallel>

<CodeCaption en="Code" vi="Mã lệnh" />

```
public int makeBooking(Cargo cargo, Voyage voyage) {
    int confirmation = orderConfirmationSequence.next();
    voyage.addCargo(cargo, confirmation);
    return confirmation;
}
```

<Parallel>
<template #en>

Because there are always last-minute cancellations, standard practice in the shipping industry is to accept more cargo than a particular vessel can carry on a voyage. This is called "overbooking."

</template>
<template #vi>

Vì luôn có những hủy chỗ phút chót, thực hành chuẩn trong ngành vận tải là nhận nhiều hàng hơn sức một con tàu chở được trong một chuyến. Việc này gọi là "overbooking".

</template>
</Parallel>

<Parallel>
<template #en>

<FigRef figs="1.9">Figure 1.9</FigRef>

</template>
<template #vi>

<FigRef figs="1.9">Hình 1.9</FigRef>

</template>
</Parallel>

<Parallel>
<template #en>

Sometimes a simple percentage of capacity is used, such as booking 110 percent of capacity. In other cases complex rules are applied, favoring major customers or certain kinds of cargo.

</template>
<template #vi>

Đôi khi người ta chỉ dùng một tỉ lệ đơn giản của sức chở, chẳng hạn đặt tới 110 phần trăm sức chứa. Trong trường hợp khác, những quy tắc phức tạp được áp đặt, ưu ái khách hàng lớn hay một số loại hàng nhất định.

</template>
</Parallel>

<Parallel>
<template #en>

This is a basic strategy in the shipping domain that would be known to any businessperson in the shipping industry, but it might not be understood by all technical people on a software team.

</template>
<template #vi>

Đây là một chiến lược cơ bản trong domain vận tải mà bất kỳ người làm nghề nào trong ngành cũng biết, nhưng chưa chắc mọi người kỹ thuật trong một đội phần mềm đều hiểu.

</template>
</Parallel>

<Parallel>
<template #en>

The requirements document contains this line:

</template>
<template #vi>

Tài liệu yêu cầu chứa dòng sau:

</template>
</Parallel>

<Parallel>
<template #en>

Allow 10% overbooking.

</template>
<template #vi>

Cho phép overbooking 10%.

</template>
</Parallel>

<Parallel>
<template #en>

The class diagram and code now look like this:

</template>
<template #vi>

Sơ đồ lớp và code giờ trông như sau:

</template>
</Parallel>

<figure id="fig-1-9" data-figs="1.9">
  <img src="/figs/ch01/fig-1-9.png" alt="Fig. 1.9" />
  <figcaption><strong>Fig. 1.9</strong> <br><strong>Hình 1.9</strong></figcaption>
</figure>

<CodeCaption en="Code" vi="Mã lệnh" />

```
public int makeBooking(Cargo cargo, Voyage voyage) {
    double maxBooking = voyage.capacity() * 1.1;
    if ((voyage.bookedCargoSize() + cargo.size()) > maxBooking) return -1;
    int confirmation = orderConfirmationSequence.next();
    voyage.addCargo(cargo, confirmation);
    return confirmation;
}
```

<Parallel>
<template #en>

Now an important business rule is hidden as a guard clause in an application method. Later, in Chapter 4, we'll look at the principle of LAYERED ARCHITECTURE, which would guide us to move the overbooking rule into a domain object, but for now let's concentrate on how we could make this knowledge more explicit and accessible to everyone on the project. This will bring us to a similar solution.

</template>
<template #vi>

Giờ đây một quy tắc nghiệp vụ quan trọng đang trốn dưới dạng một guard clause trong một phương thức của application. Sau này, ở Chương 4, ta sẽ bàn nguyên tắc kiến trúc phân lớp (layered architecture), thứ sẽ dẫn ta chuyển quy tắc overbooking vào một đối tượng domain; nhưng bây giờ hãy tập trung vào việc làm sao đưa khoản tri thức này về trạng thái tường minh và dễ tiếp cận với mọi người trong dự án. Điều đó sẽ đưa ta tới một lời giải tương tự.

</template>
</Parallel>

<Parallel>
<template #en>

1. As written, it is unlikely that any business expert could read this code to verify the rule, even with the guidance of a developer.
2. It would be difficult for a technical, non-businessperson to connect the requirement text with the code.

</template>
<template #vi>

1. Với cách viết hiện tại, khó có chuyên gia nghiệp vụ nào đọc được đoạn code này để kiểm chứng quy tắc, ngay cả có lập trình viên dẫn đường.
2. Người kỹ thuật không am nghiệp vụ sẽ khó nối văn bản yêu cầu với đoạn code.

</template>
</Parallel>

<Parallel>
<template #en>

If the rule were more complex, that much more would be at stake.

</template>
<template #vi>

Nếu quy tắc phức tạp hơn nữa, cái phải đánh cược cũng sẽ lớn tương ứng.

</template>
</Parallel>

<Parallel>
<template #en>

We can change the design to better capture this knowledge. The overbooking rule is a policy. Policy is another name for the design pattern known as STRATEGY (Gamma et al. 1995). It is usually motivated by the need to substitute different rules, which is not needed here, as far as we know. But the concept we are trying to capture does fit the meaning of a policy, which is an equally important motivation in domain-driven design. (See Chapter 12, "Relating Design Patterns to the Model.")

</template>
<template #vi>

Chúng ta có thể đổi thiết kế để chụp giữ khoản tri thức này tốt hơn. Quy tắc overbooking là một policy. Policy cũng là tên khác của design pattern STRATEGY (Gamma et al. 1995). Pattern này thường được thúc đẩy bởi nhu cầu thay thế các quy tắc khác nhau — điều theo như ta biết là chưa cần ở đây. Nhưng khái niệm ta đang cố chụp giữ vẫn khớp với nghĩa của một policy, và đó là động cơ không kém phần quan trọng trong domain-driven design. (Xem Chương 12, "Relating Design Patterns to the Model.")

</template>
</Parallel>

<img class="fig-inline" src="/figs/ch01/misc-003.png" alt="illustration" />

<Parallel>
<template #en>

The code is now:

</template>
<template #vi>

Code bây giờ là:

</template>
</Parallel>

<CodeCaption en="Code" vi="Mã lệnh" />

```
public int makeBooking(Cargo cargo, Voyage voyage) {
    if (!overbookingPolicy.isAllowed(cargo, voyage)) return -1;
    int confirmation = orderConfirmationSequence.next();
    voyage.addCargo(cargo, confirmation);
    return confirmation;
}

// Lớp Overbooking Policy mới chứa phương thức này:
public boolean isAllowed(Cargo cargo, Voyage voyage) {
    return (cargo.size() + voyage.bookedCargoSize()) <= (voyage.capacity() * 1.1);
}
```

<Parallel>
<template #en>

It will be clear to all that overbooking is a distinct policy, and the implementation of that rule is explicit and separate.

</template>
<template #vi>

Mọi người sẽ thấy rõ overbooking là một policy riêng biệt, và phần cài đặt của quy tắc ấy tường minh và tách bạch.

</template>
</Parallel>

<Parallel>
<template #en>

Now, I am not recommending that such an elaborate design be applied to every detail of the domain. Chapter 15, "Distillation," goes into depth on how to focus on the important and minimize or separate everything else. This example is meant to show that a domain model and corresponding design can be used to secure and share knowledge. The more explicit design has these advantages:

</template>
<template #vi>

Giờ thì tôi không hề khuyên áp một thiết kế cầu kỳ như thế cho từng chi tiết của domain. Chương 15, "Distillation", đi sâu vào cách tập trung vào phần quan trọng và tối thiểu hóa hay tách mọi phần còn lại. Ví dụ này chỉ nhằm cho thấy một domain model cùng thiết kế tương ứng có thể được dùng để gìn giữ và chia sẻ tri thức. Thiết kế tường minh hơn có những lợi thế sau:

</template>
</Parallel>

<Parallel>
<template #en>

1. In order to bring the design to this stage, the programmers and everyone else involved will have come to understand the nature

</template>
<template #vi>

1. Để đưa thiết kế tới giai đoạn này, lập trình viên và tất cả những người liên quan buộc phải thấm được bản chất

</template>
</Parallel>

<Parallel>
<template #en>

Figure 1.10

</template>
<template #vi>

Hình 1.10

</template>
</Parallel>

<Parallel>
<template #en>

- of overbooking as a distinct and important business rule, not just an obscure calculation.
2. Programmers can show business experts technical artifacts, even code, that should be intelligible to domain experts (with guidance), thereby closing the feedback loop.

</template>
<template #vi>

- của overbooking với tư cách một quy tắc nghiệp vụ riêng biệt và quan trọng, chứ không chỉ là một phép tính tối tăm.
2. Lập trình viên có thể cho chuyên gia nghiệp vụ xem các sản phẩm kỹ thuật, kể cả code — thứ nên là thông hiểu được với chuyên gia domain (có người dẫn giải) — nhờ đó khép kín vòng phản hồi.

</template>
</Parallel>
