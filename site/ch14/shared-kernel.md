---
title: "SHARED KERNEL"
description: "Shared Kernel — nhân chia sẻ"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Quan hệ giữa các Bounded Context</span><span class=\"nav-en\">Relationships Between BOUNDED CONTEXTS</span></span>"
  link: "/ch14/relationships-between-bounded-contexts"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Đôi đội phát triển khách hàng/nhà cung cấp</span><span class=\"nav-en\">CUSTOMER/SUPPLIER DEVELOPMENT TEAMS</span></span>"
  link: "/ch14/customer-supplier-development-teams"
---

<BiHeading anchor="shared-kernel" en="SHARED KERNEL" vi="Shared Kernel — nhân chia sẻ" />

<img class="fig-inline" src="/figs/ch14/misc-066.png" alt="illustration" />

<Parallel>
<template #en>

When functional integration is limited, the overhead of CONTINUOUS INTEGRATION may be deemed too high. This may especially be true when the teams do not have the skill or the political organization to maintain continuous integration, or when a single team is simply too big and unwieldy. So separate BOUNDED CONTEXTS might be defined and multiple teams formed.

</template>
<template #vi>

Khi tích hợp chức năng bị hạn chế, chi phí của TÍCH HỢP LIÊN TỤC có thể bị coi là quá cao. Điều này đặc biệt đúng khi các nhóm không có kỹ năng hay tổ chức chính trị để duy trì tích hợp liên tục, hoặc khi một nhóm đơn giản là quá lớn và khó quản lý. Vì vậy, các BOUNDED CONTEXT riêng biệt có thể được định nghĩa và nhiều nhóm được thành lập.

</template>
</Parallel>

<img class="fig-inline" src="/figs/ch14/misc-067.png" alt="illustration" />

<Parallel>
<template #en>

Uncoordinated teams working on closely related applications can go racing forward for a while, but what they produce may not fit together. They can end up spending more on translation layers and retrofitting than they would have on CONTINUOUS INTEGRATION in the first place, meanwhile duplicating effort and losing the benefits of a common UBIQUITOUS LANGUAGE.

</template>
<template #vi>

Các nhóm không được phối hợp làm việc trên các ứng dụng liên quan chặt chẽ có thể tiến triển tốt một thời gian, nhưng những gì họ tạo ra có thể không khớp với nhau. Họ có thể cuối cùng tiêu tốn nhiều hơn vào các lớp dịch thuật và điều chỉnh hồi tố so với TÍCH HỢP LIÊN TỤC ngay từ đầu, trong khi đó lặp lại công việc và mất đi lợi ích của NGÔN NGỮ CHUNG.

</template>
</Parallel>

<Parallel>
<template #en>

On many projects I've seen the infrastructure layer shared among teams that worked largely independently. An analogy to this can work well within the domain as well. It may be too much overhead to fully synchronize the entire model and code base, but a carefully selected subset can provide much of the benefit for less cost.

</template>
<template #vi>

Trong nhiều dự án tôi đã thấy lớp hạ tầng được chia sẻ giữa các nhóm làm việc phần lớn độc lập. Một sự tương tự có thể hoạt động tốt trong miền bài toán cũng vậy. Có thể tốn kém quá mức để đồng bộ hóa hoàn toàn toàn bộ model và codebase, nhưng một tập con được chọn lựa cẩn thận có thể cung cấp nhiều lợi ích với chi phí thấp hơn.

</template>
</Parallel>

<Parallel>
<template #en>

Therefore:

</template>
<template #vi>

Do đó:

</template>
</Parallel>

<Parallel>
<template #en>

Designate some subset of the domain model that the two teams agree to share. Of course this includes, along with this subset of the model, the subset of code or of the database design associated with that part of the model. This explicitly shared stuff has special status, and shouldn't be changed without consultation with the other team.

</template>
<template #vi>

Chỉ định một tập con của domain model mà hai nhóm đồng ý chia sẻ. Tất nhiên điều này bao gồm, cùng với tập con này của model, tập con code hoặc thiết kế cơ sở dữ liệu liên quan đến phần đó của model. Nội dung được chia sẻ tường minh này có trạng thái đặc biệt, và không nên được thay đổi mà không có sự tham khảo với nhóm kia.

</template>
</Parallel>

<Parallel>
<template #en>

Integrate a functional system frequently, but somewhat less often than the pace of CONTINUOUS INTEGRATION within the teams. At these integrations, run the tests of both teams.

</template>
<template #vi>

Tích hợp một hệ thống chức năng thường xuyên, nhưng ít thường xuyên hơn nhịp độ TÍCH HỢP LIÊN TỤC trong các nhóm. Trong các lần tích hợp này, chạy các bài kiểm tra của cả hai nhóm.

</template>
</Parallel>

<Parallel>
<template #en>

It is a careful balance. The SHARED KERNEL cannot be changed as freely as other parts of the design. Decisions involve consultation with another team. Automated test suites must be integrated because all tests of both teams must pass when changes are made. Usually, teams make changes on separate copies of the KERNEL, integrating with the other team at intervals. (For example, on a team that CONTINUOUSLY INTEGRATES daily or better, the KERNEL merger might be weekly.) Regardless of when code integration is scheduled, the sooner both teams talk about the changes, the better.

</template>
<template #vi>

Đây là sự cân bằng cẩn thận. SHARED KERNEL không thể được thay đổi tự do như các phần khác của thiết kế. Các quyết định liên quan đến việc tham khảo với nhóm khác. Các bộ kiểm tra tự động phải được tích hợp vì tất cả các bài kiểm tra của cả hai nhóm phải vượt qua khi thay đổi được thực hiện. Thông thường, các nhóm thực hiện thay đổi trên các bản sao riêng biệt của KERNEL, tích hợp với nhóm kia theo định kỳ. (Ví dụ, trên một nhóm TÍCH HỢP LIÊN TỤC hàng ngày hoặc hơn, việc hợp nhất KERNEL có thể là hàng tuần.) Bất kể khi nào tích hợp code được lên lịch, càng sớm cả hai nhóm nói về những thay đổi thì càng tốt.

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

The SHARED KERNEL is often the CORE DOMAIN, some set of GENERIC SUBDOMAINS, or both (see Chapter 15), but it can be any part of the model that is needed by both teams. The goal is to reduce duplication (but not to eliminate it, as would be the case if there were just one BOUNDED CONTEXT) and make integration between the two subsystems relatively easy.

</template>
<template #vi>

SHARED KERNEL thường là CORE DOMAIN, một tập GENERIC SUBDOMAIN, hoặc cả hai (xem Chương 15), nhưng nó có thể là bất kỳ phần nào của model mà cả hai nhóm cần. Mục tiêu là giảm sự trùng lặp (nhưng không loại bỏ nó như trong trường hợp chỉ có một BOUNDED CONTEXT) và làm cho việc tích hợp giữa hai hệ thống con trở nên tương đối dễ dàng.

</template>
</Parallel>

