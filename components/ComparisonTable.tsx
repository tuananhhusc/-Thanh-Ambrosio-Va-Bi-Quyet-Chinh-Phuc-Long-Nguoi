export default function ComparisonTable() {
  const rows = [
    {
      criterion: "Cơ sở lập luận",
      symmachus: "Quyền uy của truyền thống quá khứ, di sản tổ tiên và sự thịnh vượng vật chất của Đế quốc La Mã.",
      ambrose: "Mặc khải thiêng liêng, Chân lý độc tôn của Thiên Chúa và trách nhiệm bảo vệ linh hồn cá nhân.",
    },
    {
      criterion: "Mục đích tôn giáo",
      symmachus: "Cầu xin hòa bình và sự bảo vệ cho các vị thần từ Hoàng đế.",
      ambrose: "Cầu xin Thiên Chúa ban hòa bình và sự bảo vệ cho chính Hoàng đế.",
    },
    {
      criterion: "Bản chất của Thần thánh",
      symmachus: "Nữ thần Chiến thắng là một thế lực bảo trợ cần được cúng tế để đổi lấy thắng lợi quân sự.",
      ambrose: "Chiến thắng không phải là một nữ thần có quyền cai trị, mà là một \"món quà\" từ sức mạnh quân sự.",
    },
    {
      criterion: "Cách tiếp cận đa nguyên",
      symmachus: "Mỗi tôn giáo có con đường riêng, chính đáng để dẫn đến một bí ẩn tối cao duy nhất.",
      ambrose: "Chân lý đã được khám phá trọn vẹn qua Trí tuệ của Thiên Chúa; bác bỏ hoàn toàn việc thờ ngẫu tượng.",
    },
    {
      criterion: "Thái độ đối với văn hóa",
      symmachus: "Giữ gìn nguyên vẹn phong tục cổ xưa để tránh tai ương.",
      ambrose: "Lịch sử luôn tiến hóa. Đức tin Cơ Đốc giáo là mùa gặt muộn màng nhưng chín muồi của nhân loại.",
    },
  ];

  return (
    <div style={{ overflowX: "auto", margin: "1.5rem 0 2rem" }}>
      <table className="comparison-table">
        <thead>
          <tr>
            <th>Tiêu Chí So Sánh</th>
            <th>Chiến Lược của Symmachus (Ngoại giáo)</th>
            <th>Chiến Lược của Thánh Ambrôsiô (Cơ Đốc giáo)</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.criterion}>
              <td>{row.criterion}</td>
              <td>{row.symmachus}</td>
              <td>{row.ambrose}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
